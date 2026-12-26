using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.Entities
{
    public class Group
    {
        public int Id { get; set; }

        [MaxLength(50)]
        public string GroupName { get; set; }
        public int StudentCount { get; set; }
        public virtual List<Lesson> Lessons { get; set; } = new List<Lesson>();
    }
}
