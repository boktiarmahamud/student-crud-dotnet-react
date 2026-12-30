using System.ComponentModel.DataAnnotations;

namespace StudentAPI.DTOs
{
    public class StudentCreateDto
    {
        [Required, StringLength(100)] 
        public string Name { get; set; } = "";
        [Required, StringLength(20)] 
        public string Roll { get; set; } = "";
        [Required, StringLength(20)] 
        public string Class { get; set; } = "";
        [Range(3, 100)] 
        public int Age { get; set; }
        [Required, Phone, StringLength(20)] 
        public string Phone { get; set; } = "";
    }
}
