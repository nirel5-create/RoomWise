using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.DTO
{
    public class LessonDTO
    {
        public int LessonId { get; set; }
        public string LessonName { get; set; }
        public RoomTypeDTO RequiredRoomType { get; set; }
        public string GroupName { get; set; }
        public int StudentCount { get; set; }
    }
}
