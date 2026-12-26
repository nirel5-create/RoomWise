using RoomWise.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.DAL
{
    public class RoomDAL : ICRUD<Room>
    {
        public bool AddNew(Room newEntity)
        {
            using RoomWiseContext context = new RoomWiseContext();
            context.Rooms.Add(newEntity);
            int records = context.SaveChanges();

            if (records > 0) {
                return true;
            }
            return false;
        }

        public bool Delete(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Room room = context.Rooms.Find(id);
            if (room == null)
            {
                return false;
            }
   
            context.Rooms.Remove(room);
            context.SaveChanges();
            return true;
        }

        public Room Get(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Room room = context.Rooms.Include(r => r.Bookings).FirstOrDefault(r => r.Id == id);
            return room;
        }

        public List<Room> GetAll()
        {
            using RoomWiseContext context = new RoomWiseContext();
            List<Room> rooms = context.Rooms.Include(r => r.Bookings).ToList();
            return rooms;

        }

        public bool Update(Room entity)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Room existingRoom = context.Rooms.Find(entity.Id);
            if (existingRoom == null)
            {
                return false;
            }
            existingRoom.Capacity = entity.Capacity;
            existingRoom.RoomName = entity.RoomName;
            existingRoom.RoomType = entity.RoomType;
            existingRoom.Floor = entity.Floor;
            context.SaveChanges();
            return true;
        }

        public List<Room> GetByMinCapacity(int minCapacity)
        {
            using RoomWiseContext context = new RoomWiseContext();
            List<Room> roomsWithMinCapacity = context.Rooms.Include(r => r.Bookings).Where(r => r.Capacity >= minCapacity).ToList();
            return roomsWithMinCapacity;
        }

        public bool HasBookings(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            return context.Bookings.Any(b => b.RoomId == id);
        }
    }
}
