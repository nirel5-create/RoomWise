using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.BL
{
    public static class BookingRules
    {
        // Two bookings overlap when each one starts before the other ends
        public static bool Overlaps(DateTime startA, DateTime endA, DateTime startB, DateTime endB)
        {
            return startB < endA && startA < endB  ;
        }
    }
}
