
# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY backend/InterviewManagement.API/InterviewManagement.API.csproj ./
RUN dotnet restore InterviewManagement.API.csproj

COPY backend/InterviewManagement.API/ ./
RUN dotnet publish InterviewManagement.API.csproj -c Release -o /app/publish --no-restore

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production

EXPOSE 10000

CMD ["sh", "-c", "dotnet InterviewManagement.API.dll --urls http://0.0.0.0:${PORT:-10000}"]
