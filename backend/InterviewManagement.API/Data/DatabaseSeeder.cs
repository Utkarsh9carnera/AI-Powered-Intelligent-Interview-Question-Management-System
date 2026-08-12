using Microsoft.EntityFrameworkCore;

namespace InterviewManagement.API.Data
{
    public static class DatabaseSeeder
    {
        public static async Task SeedAsync(ApplicationDbContext context)
        {
            Console.WriteLine("Testing raw SQL...");

            var count = await context.Database
                .SqlQueryRaw<int>(@"SELECT COUNT(*) FROM ""RolePermissions"";")
                .SingleAsync();

            Console.WriteLine($"Count = {count}");
        }
    }
}