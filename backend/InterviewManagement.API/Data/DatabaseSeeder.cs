using InterviewManagement.API.Models;

namespace InterviewManagement.API.Data
{
    public static class DatabaseSeeder
    {
        public static async Task SeedAsync(ApplicationDbContext context)
{
    // Seed Roles first
    if (!context.RoleTypes.Any())
    {
        context.RoleTypes.AddRange(
            new RoleType
            {
                RoleId = Guid.NewGuid(),
                RoleName = "Root",
                Description = "Root User"
            },
            new RoleType
            {
                RoleId = Guid.NewGuid(),
                RoleName = "Admin",
                Description = "Administrator"
            },
            new RoleType
            {
                RoleId = Guid.NewGuid(),
                RoleName = "Question Manager",
                Description = "Question Manager"
            },
            new RoleType
            {
                RoleId = Guid.NewGuid(),
                RoleName = "Viewer",
                Description = "Viewer"
            }
        );

        await context.SaveChangesAsync();
    }

    // If permissions already exist, don't seed again
    if (context.RolePermissions.Any())
        return;

    var root = context.RoleTypes.First(r => r.RoleName == "Root");
    var admin = context.RoleTypes.First(r => r.RoleName == "Admin");
    var qm = context.RoleTypes.First(r => r.RoleName == "Question Manager");
    var viewer = context.RoleTypes.First(r => r.RoleName == "Viewer");

    // Rest of your existing code remains exactly the same...


            var permissions = new List<RolePermission>
            {
                // =========================
                // ROOT
                // =========================
                CreatePermission(root.RoleId, "User", true, true, true, true),
                CreatePermission(root.RoleId, "Question", true, true, true, true),
                CreatePermission(root.RoleId, "Metadata", true, true, true, true),
                CreatePermission(root.RoleId, "Search", true, true, true, true),
                CreatePermission(root.RoleId, "AuditLog", true, true, true, true),
                CreatePermission(root.RoleId, "Role", true, true, true, true),

                // =========================
                // ADMIN
                // =========================
                CreatePermission(admin.RoleId, "User", true, true, true, false),
                CreatePermission(admin.RoleId, "Question", true, true, true, true),
                CreatePermission(admin.RoleId, "Metadata", true, true, true, true),
                CreatePermission(admin.RoleId, "Search", true, true, true, true),
                CreatePermission(admin.RoleId, "AuditLog", true, false, false, false),
                CreatePermission(admin.RoleId, "Role", true, true, true, false),

                // =========================
                // QUESTION MANAGER
                // =========================
                CreatePermission(qm.RoleId, "Question", true, true, true, true),
                CreatePermission(qm.RoleId, "Metadata", true, true, true, true),
                CreatePermission(qm.RoleId, "Search", true, true, true, true),

                // =========================
                // VIEWER
                // =========================
                CreatePermission(viewer.RoleId, "Question", true, false, false, false),
                CreatePermission(viewer.RoleId, "Search", true, false, false, false)
            };

            context.RolePermissions.AddRange(permissions);

            await context.SaveChangesAsync();
        }

        private static RolePermission CreatePermission(
            Guid roleId,
            string permission,
            bool canView,
            bool canCreate,
            bool canUpdate,
            bool canDelete)
        {
            return new RolePermission
            {
                RolePermissionId = Guid.NewGuid(),
                RoleId = roleId,
                Permission = permission,
                CanView = canView,
                CanCreate = canCreate,
                CanUpdate = canUpdate,
                CanDelete = canDelete
            };
        }
    }
}