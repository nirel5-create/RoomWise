using RoomWise.DAL;
using RoomWise.DTO;
using RoomWise.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.BL
{
    public class RoomBL:ICRUD<RoomDTO>
    {
        private RoomDTO Convert (Room room)
        {
            return new RoomDTO
            {
                RoomId = room.Id,
                Capacity = room.Capacity,
                RoomName = room.RoomName,
                RoomType = (RoomTypeDTO)room.RoomType,
                Floor = room.Floor,
            };
        }
        private Room Convert (RoomDTO room)
        {
            return new Room
            {
                Id = room.RoomId,
                Capacity = room.Capacity,
                RoomName = room.RoomName,
                RoomType = (RoomType)room.RoomType,
                Floor = room.Floor,
            };
        }
        public OperationResult AddNew(RoomDTO dto)
        {
            Room entity = Convert(dto);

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

        public RoomDTO Get(int id)
        {
            RoomDAL roomDAL = new RoomDAL();
            Room room = roomDAL.Get(id);
            if (room == null)
            {
                return null;
            }
            return Convert(room);
        }

        public List<RoomDTO> GetAll()
        {
            RoomDAL roomDAL = new RoomDAL();
            return roomDAL.GetAll().Select((room) => Convert(room)).ToList();
        }

        public OperationResult Update(RoomDTO dto)
        {
            Room entity = Convert(dto);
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

        public List<RoomDTO> GetByMinCapacity(int minCapacity)
        {
            RoomDAL roomDAL= new RoomDAL();
            return roomDAL.GetByMinCapacity(minCapacity).Select((room)=>Convert(room)).ToList();
        }
    }
}
