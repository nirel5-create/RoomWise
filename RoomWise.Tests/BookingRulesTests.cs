using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using RoomWise.BL;
using Xunit;

namespace RoomWise.Tests
{
    public class BookingRulesTests
    {
        [Theory]
        [InlineData("09:00", "10:00", false)] // ends exactly when the existing one starts
        [InlineData("11:00", "13:00", true)]  // starts in the middle
        [InlineData("10:30", "11:00", true)]  // fully inside
        [InlineData("09:00", "13:00", true)]  // covers the existing one
        [InlineData("12:00", "14:00", false)] // starts exactly when the existing one ends
        public void Overlaps_WithBookingFrom10To12(string start, string end, bool expected)
        {
            // Act: compare the new booking with an existing one, 10:00-12:00
            bool result = BookingRules.Overlaps(At(start), At(end), At("10:00"), At("12:00"));

            // Assert
            Assert.Equal(expected, result);
        }

        // Builds a full date from an hour, always on the same day
        private static DateTime At(string time) => DateTime.Parse($"2027-01-10 {time}");
    }
}
