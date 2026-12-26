using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using RoomWise.Entities;

namespace RoomWise.DAL
{
    public class RoomWiseContext : DbContext
    {
        public DbSet<Booking> Bookings { get; set; }
        public DbSet<Group> Groups { get; set; }
        public DbSet<Lesson> Lessons { get; set; }
        public DbSet<Room> Rooms { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlServer("Data Source=DESKTOP-33RTKPD\\SQLEXPRESS;Initial Catalog=RoomWise;Integrated Security=True;Connect Timeout=30;Encrypt=False;Trust Server Certificate=True;Application Intent=ReadWrite;Multi Subnet Failover=False");
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Booking>()
            .HasOne(b => b.Room)
             .WithMany(r => r.Bookings)
             .HasForeignKey(b => b.RoomId)
             .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Group>().HasData(
                new Group() { Id = 1, GroupName = "SWE", StudentCount = 6 },
                new Group() { Id = 2, GroupName = "PE", StudentCount = 10 },
                new Group() { Id = 3, GroupName = "E", StudentCount = 20 }
            );

            modelBuilder.Entity<Room>().HasData(
               new Room() { Id = 1, Capacity = 20, RoomName = "C101", RoomType = RoomType.Computers, Floor = 1 },
               new Room() { Id = 2, Capacity = 40, RoomName = "G1", RoomType = RoomType.Gym, Floor = 2 },
               new Room() { Id = 3, Capacity = 50, RoomName = "A1", RoomType = RoomType.Classroom, Floor = 3 }
            );

            modelBuilder.Entity<Lesson>().HasData(
               new Lesson() { Id = 1, LessonName = ".NETCORE", GroupId = 1, RequiredRoomType = RoomType.Computers },
               new Lesson() { Id = 2, LessonName = "Basketball", GroupId = 2, RequiredRoomType = RoomType.Gym },
               new Lesson() { Id = 3, LessonName = "Didactics", GroupId = 3, RequiredRoomType = RoomType.Classroom }
            );
        }
    }
}
