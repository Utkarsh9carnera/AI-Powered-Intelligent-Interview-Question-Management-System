
using Google.Apis.Auth;
using InterviewManagement.API.Configuration;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.Extensions.Options;
using System.Text;
using System.Text.Json;

namespace InterviewManagement.API.Services.Implementations
{
    public class GoogleAuthService : IGoogleAuthService
    {
        private readonly GoogleAuthSettings _googleAuthSettings;

        public GoogleAuthService(
            IOptions<GoogleAuthSettings> googleAuthSettings)
        {
            _googleAuthSettings = googleAuthSettings.Value;
        }

        public async Task<GoogleJsonWebSignature.Payload> VerifyGoogleTokenAsync(
            string idToken)
        {
            var expectedClientId = _googleAuthSettings.ClientId?.Trim();

            if (string.IsNullOrWhiteSpace(expectedClientId))
            {
                throw new InvalidOperationException(
                    "Google Client ID is missing from backend configuration.");
            }

            // Diagnostic: read the token audience without logging the token.
            var tokenAudience = GetTokenAudience(idToken);

            Console.WriteLine("========== GOOGLE TOKEN VALIDATION ==========");
            Console.WriteLine($"Expected Client ID: {expectedClientId}");
            Console.WriteLine($"Token Audience: {tokenAudience}");
            Console.WriteLine("==========================================");

            // Google token validation settings
            var settings = new GoogleJsonWebSignature.ValidationSettings
            {
                Audience = new[]
                {
                    expectedClientId
                }
            };

            // Validate signature, issuer, expiry, and audience
            var payload = await GoogleJsonWebSignature.ValidateAsync(
                idToken,
                settings);

            return payload;
        }

        private static string GetTokenAudience(string idToken)
        {
            try
            {
                var parts = idToken.Split('.');

                if (parts.Length != 3)
                {
                    return "Invalid JWT format";
                }

                var payload = parts[1];

                // Convert Base64Url to standard Base64
                payload = payload.Replace('-', '+').Replace('_', '/');

                switch (payload.Length % 4)
                {
                    case 2:
                        payload += "==";
                        break;
                    case 3:
                        payload += "=";
                        break;
                }

                var jsonBytes = Convert.FromBase64String(payload);
                var json = Encoding.UTF8.GetString(jsonBytes);

                using var document = JsonDocument.Parse(json);

                if (!document.RootElement.TryGetProperty("aud", out var audience))
                {
                    return "aud claim not found";
                }

                if (audience.ValueKind == JsonValueKind.String)
                {
                    return audience.GetString() ?? "null";
                }

                if (audience.ValueKind == JsonValueKind.Array)
                {
                    var audiences = new List<string>();

                    foreach (var item in audience.EnumerateArray())
                    {
                        if (item.ValueKind == JsonValueKind.String)
                        {
                            audiences.Add(item.GetString() ?? "");
                        }
                    }

                    return string.Join(", ", audiences);
                }

                return audience.ToString();
            }
            catch
            {
                return "Unable to decode token audience";
            }
        }
    }
}