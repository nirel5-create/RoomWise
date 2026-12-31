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
    public class RoomBLTests
    {
        [Fact]
        public void GetRoomTypes_ContainsGym()
        {
            RoomBL roomBL = new RoomBL();
            List<RoomTypeDTO> roomTypes = roomBL.GetRoomTypes();
            Assert.Contains(RoomTypeDTO.Gym, roomTypes);
        }
    }
}
