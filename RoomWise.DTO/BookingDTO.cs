using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.DTO
{
    public class BookingDTO
    {
        public int BookingId { get; set; }
        public int RoomId { get; set; }
        public int LessonId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }

        public string? RoomName { get; set; }
        public string? LessonName { get; set; }
        public string? GroupName { get; set; }
    }
}
