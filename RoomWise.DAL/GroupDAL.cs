using RoomWise.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.DAL
{
    public class GroupDAL : ICRUD<Group>
    {
        public bool AddNew(Group newEntity)
        {
            using RoomWiseContext context = new RoomWiseContext();
            context.Groups.Add(newEntity);
            int records = context.SaveChanges();

            if (records > 0)
            {
                return true;
            }
            return false;
        }
        public bool Delete(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Group group = context.Groups.Find(id);
            if (group == null)
            {
                return false;
            }

            context.Groups.Remove(group);
            context.SaveChanges();
            return true;
        }
        public Group Get(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Group group = context.Groups.Include(g => g.Lessons).FirstOrDefault(g => g.Id == id);
            return group;
        }
        public List<Group> GetAll()
        {
            using RoomWiseContext context = new RoomWiseContext();
            List<Group> groups = context.Groups.Include(g => g.Lessons).ToList();
            return groups;
        }
        public bool Update(Group entity)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Group existingGroup = context.Groups.Find(entity.Id);
            if (existingGroup == null)
            {
                return false;
            }
            existingGroup.GroupName = entity.GroupName;
            existingGroup.StudentCount = entity.StudentCount;
            context.SaveChanges();
            return true;
        }
        public bool HasLessons(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            return context.Lessons.Any(l => l.GroupId == id);
        }
    }
}
