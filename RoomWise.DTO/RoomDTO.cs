using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.DTO
{
    public class RoomDTO
    {
        public int RoomId { get; set; }
        public int Capacity { get; set; }
        public string RoomName { get; set; }
        public RoomTypeDTO RoomType { get; set; }
        public int Floor { get; set; }
        public int BookingsCount { get; set; }
    }
}
