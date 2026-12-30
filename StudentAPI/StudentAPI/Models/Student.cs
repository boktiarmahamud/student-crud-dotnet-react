using System.ComponentModel.DataAnnotations;

namespace StudentAPI.Models
{
    public class Student
    {
        public int Id { get; set; }
        [Required, StringLength(100)]
        public string Name { get; set; }
        [Required, StringLength(20)]   
        public string Roll { get; set; }
        [Required, StringLength(50)]
        public string Class { get; set; }
        [Range(3, 50)]
        public int Age { get; set; }
        [Required, Phone, StringLength(15)]
        public string Phone { get; set; }
    }
}
