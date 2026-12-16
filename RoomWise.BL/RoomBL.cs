using RoomWise.DAL;
using RoomWise.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.BL
{
    public class RoomBL:ICRUD<Room>
    {
        public OperationResult AddNew(Room entity)
        {
            if (!IsValid(entity))
                return OperationResult.Invalid;
            RoomDAL roomDAL = new RoomDAL();
            roomDAL.AddNew(entity);
            return OperationResult.Success;
        }

        public OperationResult Delete(int id)
        {
            RoomDAL roomDAL = new RoomDAL();
            if(roomDAL.Get(id) == null)
            {
                return OperationResult.NotFound;
            }
            if(roomDAL.HasBookings(id))
            {
                return OperationResult.InUse;
            }
            roomDAL.Delete(id);
            return OperationResult.Success;
        }

        public Room Get(int id)
        {
            RoomDAL roomDAL = new RoomDAL();
            return roomDAL.Get(id);
        }

        public List<Room> GetAll()
        {
            RoomDAL roomDAL = new RoomDAL();
            return roomDAL.GetAll();
        }

        public OperationResult Update(Room entity)
        {
            if (!IsValid(entity))
            {
                return OperationResult.Invalid;
            }
            RoomDAL roomDAL = new RoomDAL();
            bool found = roomDAL.Update(entity);
            if (!found)
            {
                return OperationResult.NotFound;
            }
            return OperationResult.Success;
        }

        private bool IsValid(Room room)
        {
            if (room.Capacity <= 0) return false;

            if (string.IsNullOrWhiteSpace(room.RoomName) || room.RoomName.Length > 50) return false;

            if (!Enum.IsDefined(typeof(RoomType), room.RoomType)) return false;

            return true;
        }

        public List<Room> GetByMinCapacity(int minCapacity)
        {
            RoomDAL roomDAL= new RoomDAL();
            return roomDAL.GetByMinCapacity(minCapacity);
        }
    }
}
