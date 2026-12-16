using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.Entities
{
    public class Lesson
    {
        public int Id { get; set; }
    
        [MaxLength(50)]
        public string LessonName { get; set; }
        public int GroupId { get; set; }
        public virtual Group Group { get; set; }
        public RoomType RequiredRoomType { get; set; }
    }
}
