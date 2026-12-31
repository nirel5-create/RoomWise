using RoomWise.DAL;
using RoomWise.DTO;
using RoomWise.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using AutoMapper;

namespace RoomWise.BL
{
    public class RoomBL:ICRUD<RoomDTO>
    {
        private static readonly IMapper _mapper = new MapperConfiguration(cfg =>
        {
            cfg.CreateMap<Room, RoomDTO>()
                .ForMember(dest => dest.RoomId, opt => opt.MapFrom(src => src.Id))
                .ForMember(dest => dest.BookingsCount, opt => opt.MapFrom(src => src.Bookings.Count()))
                .ReverseMap();
        }).CreateMapper();
        public OperationResult AddNew(RoomDTO dto)
        {
            Room entity = _mapper.Map<Room>(dto);

            if (!IsValid(entity))
                return OperationResult.Invalid;
            RoomDAL roomDAL = new RoomDAL();
            roomDAL.AddNew(entity);
            dto.RoomId = entity.Id;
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
            return _mapper.Map<RoomDTO>(room);
        }

        public List<RoomDTO> GetAll()
        {
            RoomDAL roomDAL = new RoomDAL();
            return _mapper.Map<List<RoomDTO>>(roomDAL.GetAll());
        }

        public OperationResult Update(RoomDTO dto)
        {
            Room entity =_mapper.Map<Room>(dto);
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
            return _mapper.Map<List<RoomDTO>>(roomDAL.GetByMinCapacity(minCapacity));
        }
        public List<RoomTypeDTO> GetRoomTypes()
        {
            return Enum.GetValues<RoomTypeDTO>().ToList();
        }
    }
}
