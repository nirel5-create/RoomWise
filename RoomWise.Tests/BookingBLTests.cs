using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using RoomWise.BL;
using RoomWise.DTO;
using Xunit;

namespace RoomWise.Tests
{
    public class BookingBLTests
    {
        private readonly BookingBL _bookingBL = new BookingBL();

        // A valid booking: Didactics (lesson 3) in classroom A1 (room 3), one year from today
        private static BookingDTO CreateBooking(int startHour, int endHour) => new BookingDTO
        {
            RoomId = 3,
            LessonId = 3,
            StartTime = DateTime.Today.AddYears(1).AddHours(startHour),
            EndTime = DateTime.Today.AddYears(1).AddHours(endHour)
        };

        [Fact]
        public void AddNew_EndsBeforeStart_ReturnsInvalid()
        {
            BookingDTO booking = CreateBooking(12, 10);

            Assert.Equal(OperationResult.Invalid, _bookingBL.AddNew(booking));
        }

        [Fact]
        public void AddNew_UnknownRoom_ReturnsNotFound()
        {
            BookingDTO booking = CreateBooking(10, 12);
            booking.RoomId = 0;

            Assert.Equal(OperationResult.NotFound, _bookingBL.AddNew(booking));
        }

        [Fact]
        public void AddNew_WrongRoomType_ReturnsInvalid()
        {
            BookingDTO booking = CreateBooking(10, 12);
            booking.RoomId = 2; // a gym, but the lesson needs a classroom

            Assert.Equal(OperationResult.Invalid, _bookingBL.AddNew(booking));
        }

        [Fact]
        public void AddNew_RoomAlreadyBooked_ReturnsInUse()
        {
            BookingDTO first = CreateBooking(10, 12);
            BookingDTO second = CreateBooking(11, 13);
            try
            {
                Assert.Equal(OperationResult.Success, _bookingBL.AddNew(first));
                Assert.Equal(OperationResult.InUse, _bookingBL.AddNew(second));
            }
            finally
            {
                // Always clean up, even if the test fails
                _bookingBL.Delete(first.BookingId);
                _bookingBL.Delete(second.BookingId);
            }
        }

        [Fact]
        public void Update_ExtendsOwnBooking_ReturnsSuccess()
        {
            BookingDTO booking = CreateBooking(10, 12);
            try
            {
                _bookingBL.AddNew(booking);
                booking.EndTime = booking.EndTime.AddHours(1);
                Assert.Equal(OperationResult.Success, _bookingBL.Update(booking));
            }
            finally
            {
                _bookingBL.Delete(booking.BookingId);
            }
        }
    }
}
