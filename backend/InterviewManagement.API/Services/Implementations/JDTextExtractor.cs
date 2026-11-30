using Microsoft.AspNetCore.Http;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;
using UglyToad.PdfPig;
using System.Text;

namespace InterviewManagement.API.Services.Implementations
{
    public class JDTextExtractor
    {
        public string ExtractText(IFormFile file)
        {
            if (file == null || file.Length == 0)
                throw new ArgumentException("Uploaded file is empty.");

            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();

            return extension switch
            {
                ".pdf" => ExtractFromPdf(file),
                ".docx" => ExtractFromDocx(file),
                _ => throw new ArgumentException("Only PDF and DOCX files are supported.")
            };
        }

        private string ExtractFromPdf(IFormFile file)
        {
            using var stream = file.OpenReadStream();
            using var document = PdfDocument.Open(stream);

            var text = new StringBuilder();

            foreach (var page in document.GetPages())
            {
                text.AppendLine(page.Text);
            }

            return text.ToString().Trim();
        }

        private string ExtractFromDocx(IFormFile file)
        {
            using var stream = file.OpenReadStream();
            using var document = WordprocessingDocument.Open(stream, false);

            var body = document.MainDocumentPart?.Document.Body;

            if (body == null)
                return string.Empty;

            return string.Join(
                Environment.NewLine,
                body.Descendants<Paragraph>()
                    .Select(p => p.InnerText)
                    .Where(text => !string.IsNullOrWhiteSpace(text))
            ).Trim();
        }
    }
}