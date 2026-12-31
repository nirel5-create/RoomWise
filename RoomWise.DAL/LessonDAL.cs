using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using RoomWise.Entities;

namespace RoomWise.DAL
{
    public class LessonDAL
    {
        public List<Lesson> GetAll()
        {
            using RoomWiseContext context = new RoomWiseContext();
            List<Lesson> lessons = context.Lessons.Include(l => l.Group).ToList();
            return lessons;
        }

        public Lesson Get(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Lesson lesson = context.Lessons.Include(l => l.Group).FirstOrDefault(l => l.Id == id);
            return lesson;
        }
    }
}
