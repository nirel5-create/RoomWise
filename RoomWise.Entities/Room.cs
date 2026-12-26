using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.Entities
{
    public enum RoomType { Computers, Gym, Classroom }
    public class Room
    {
        public int Id { get; set; }
        public int Capacity { get; set; }

        [MaxLength(50)]
        public string RoomName { get; set; }
        public RoomType RoomType { get; set; }
        public int Floor { get; set; }

        public virtual List<Booking> Bookings { get; set; } = new List<Booking>();
    }
}
