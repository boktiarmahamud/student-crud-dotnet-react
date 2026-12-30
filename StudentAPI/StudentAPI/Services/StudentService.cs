using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Query.SqlExpressions;
using StudentAPI.Data;
using StudentAPI.DTOs;
using StudentAPI.Models;
using StudentAPI.Services;
namespace StudentAPI.Services
{
    public class StudentService(StudentDbContext context) : IStudentService
    {
        public async Task<List<StudentResponseDto>> GetAllAsync() =>
        (await context.Students.AsNoTracking().ToListAsync()).Select(ToDto).ToList();

        public async Task<StudentResponseDto?> GetByIdAsync(int id)
        {
            var s = await context.Students.FindAsync(id);
            return s is null ? null : ToDto(s);
        }

        public async Task<StudentResponseDto> CreateAsync(StudentCreateDto dto)
        {
            var s = new Student();
            Apply(s, dto);
            context.Students.Add(s);
            await context.SaveChangesAsync();
            return ToDto(s);
        }

        public async Task<bool> UpdateAsync(int id, StudentUpdateDto dto)
        {
            var s = await context.Students.FindAsync(id);
            if (s is null) return false;
            Apply(s, dto);
            await context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var s = await context.Students.FindAsync(id);
            if (s is null) return false;
            context.Students.Remove(s);
            await context.SaveChangesAsync();
            return true;
        }

        private static StudentResponseDto ToDto(Student s) => new()
        {
            Id = s.Id,
            Name = s.Name,
            Roll = s.Roll,
            Class = s.Class,
            Age = s.Age,
            Phone = s.Phone
        };

        private static void Apply(Student s, StudentCreateDto dto)
        {
            s.Name = dto.Name;
            s.Roll = dto.Roll;
            s.Class = dto.Class;
            s.Age = dto.Age;
            s.Phone = dto.Phone;
        }
    }
}
