using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace InterviewManagement.API.Migrations
{
    /// <inheritdoc />
    public partial class AddSpreadsheetUploadRelationToQuestion : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<Guid>(
                name: "SpreadsheetUploadId",
                table: "Questions",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_Questions_SpreadsheetUploadId",
                table: "Questions",
                column: "SpreadsheetUploadId");

            migrationBuilder.AddForeignKey(
                name: "FK_Questions_SpreadsheetUploads_SpreadsheetUploadId",
                table: "Questions",
                column: "SpreadsheetUploadId",
                principalTable: "SpreadsheetUploads",
                principalColumn: "SpreadsheetUploadId",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Questions_SpreadsheetUploads_SpreadsheetUploadId",
                table: "Questions");

            migrationBuilder.DropIndex(
                name: "IX_Questions_SpreadsheetUploadId",
                table: "Questions");

            migrationBuilder.DropColumn(
                name: "SpreadsheetUploadId",
                table: "Questions");
        }
    }
}
