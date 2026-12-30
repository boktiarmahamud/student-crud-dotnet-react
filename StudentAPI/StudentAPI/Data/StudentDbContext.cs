using Microsoft.EntityFrameworkCore;
using StudentAPI.Models;

namespace StudentAPI.Data
{
    public class StudentDbContext : DbContext
    {
        public StudentDbContext(DbContextOptions<StudentDbContext> options) : base(options)
        {
        }
        public DbSet<Student> Students { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Student>().HasData(
                new Student { Id = 1, Name = "John Doe", Roll = "12345", Class = "10th Grade", Age = 15, Phone = "123-456-7890" },
                new Student { Id = 2, Name = "Jane Smith", Roll = "67890", Class = "11th Grade", Age = 16, Phone = "987-654-3210" }
            );
        }

    }
    
}
