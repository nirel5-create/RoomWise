using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using RoomWise.Entities;

namespace RoomWise.DAL
{
    public class BookingDAL:ICRUD<Booking>
    {
        public List<Booking> GetAll()
        {
            using RoomWiseContext context = new RoomWiseContext();
            return context.Bookings
                .Include(b => b.Room)
                .Include(b => b.Lesson)
                    .ThenInclude(l => l.Group)
                .ToList();
        }
        public Booking Get(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            return context.Bookings.
                Include(b=>b.Room)
                .Include(b=>b.Lesson)
                .ThenInclude(l=>l.Group).
                FirstOrDefault(b=>b.Id==id);
        }
        public bool AddNew(Booking newEntity)
        {
            using RoomWiseContext context = new RoomWiseContext();
            context.Bookings.Add(newEntity);
            return context.SaveChanges() > 0;
        }
        public bool Update(Booking entity)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Booking existingBooking = context.Bookings.Find(entity.Id);
            if (existingBooking == null) return false;

            existingBooking.RoomId = entity.RoomId;
            existingBooking.LessonId = entity.LessonId;
            existingBooking.StartTime = entity.StartTime;
            existingBooking.EndTime = entity.EndTime;
            context.SaveChanges();
            return true;
        }
        public bool Delete(int id)
        {
            using RoomWiseContext context = new RoomWiseContext();
            Booking booking = context.Bookings.Find(id);
            if (booking == null) return false;

            context.Bookings.Remove(booking);
            context.SaveChanges();
            return true;
        }
        public List<Booking> GetBookingsOnDay(DateTime day)
        {
            using RoomWiseContext context = new RoomWiseContext();
            return context.Bookings.Where(b => b.StartTime.Date == day.Date).ToList();
        }
    }
}
