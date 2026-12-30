using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentAPI.Models;
using StudentAPI.Data;
using StudentAPI.Services;
using StudentAPI.DTOs;

[Route("api/[controller]")]
[ApiController]
public class StudentsController (IStudentService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<StudentResponseDto>>> GetAll() =>
        await service.GetAllAsync();

    [HttpGet("{id}")]
    public async Task<ActionResult<StudentResponseDto>> GetById(int id)
    {
        var s = await service.GetByIdAsync(id);
        return s is null ? NotFound() : Ok(s);
    }

    [HttpPost]
    public async Task<ActionResult<StudentResponseDto>> Create(StudentCreateDto dto)
    {
        var s = await service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = s.Id }, s);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> Update(int id, StudentUpdateDto dto)
    {
        var updated = await service.UpdateAsync(id, dto);
        return updated ? NoContent() : NotFound();
    }
    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var deleted = await service.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }

}
