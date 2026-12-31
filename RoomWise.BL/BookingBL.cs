using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using AutoMapper;
using RoomWise.DAL;
using RoomWise.DTO;
using RoomWise.Entities;

namespace RoomWise.BL
{
    public class BookingBL : ICRUD<BookingDTO>
    {
        private static readonly IMapper _mapper = new MapperConfiguration(cfg =>
        {
            cfg.CreateMap<Booking, BookingDTO>()
                .ForMember(dest => dest.BookingId, opt => opt.MapFrom(src => src.Id))
                .ForMember(dest => dest.RoomName, opt => opt.MapFrom(src => src.Room.RoomName))
                .ForMember(dest => dest.LessonName, opt => opt.MapFrom(src => src.Lesson.LessonName))
                .ForMember(dest => dest.GroupName, opt => opt.MapFrom(src => src.Lesson.Group.GroupName));

            cfg.CreateMap<BookingDTO, Booking>()
                .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.BookingId));
        }).CreateMapper();

        public List<BookingDTO> GetAll() => _mapper.Map<List<BookingDTO>>(new BookingDAL().GetAll());
        public BookingDTO Get(int id) => _mapper.Map<BookingDTO>(new BookingDAL().Get(id));
        public OperationResult AddNew(BookingDTO dto)
        {
            OperationResult check = Validate(dto);
            if (check != OperationResult.Success) return check;

            Booking entity = _mapper.Map<Booking>(dto);
            new BookingDAL().AddNew(entity);
            dto.BookingId = entity.Id;
            return OperationResult.Success;
        }
        public OperationResult Update(BookingDTO dto)
        {
            OperationResult check = Validate(dto);
            if (check != OperationResult.Success) return check;

            bool found = new BookingDAL().Update(_mapper.Map<Booking>(dto));
            return found ? OperationResult.Success : OperationResult.NotFound;
        }
        public OperationResult Delete(int id)
        {
            bool found = new BookingDAL().Delete(id);
            return found ? OperationResult.Success : OperationResult.NotFound;
        }

        // The same rules apply to a new booking and to an updated one
        private OperationResult Validate(BookingDTO dto)
        {
            if (!IsValidTime(dto)) return OperationResult.Invalid;

            Room room = new RoomDAL().Get(dto.RoomId);
            Lesson lesson = new LessonDAL().Get(dto.LessonId);
            if (room == null || lesson == null) return OperationResult.NotFound;

            if (!RoomFitsLesson(room, lesson)) return OperationResult.Invalid;
            if (IsRoomTaken(dto)) return OperationResult.InUse;

            return OperationResult.Success;
        }

        // A booking must be in the future and start and end on the same day
        private bool IsValidTime(BookingDTO dto) =>
            dto.StartTime > DateTime.Now
            && dto.StartTime < dto.EndTime
            && dto.StartTime.Date == dto.EndTime.Date;

        private bool RoomFitsLesson(Room room, Lesson lesson) =>
            room.RoomType == lesson.RequiredRoomType
            && room.Capacity >= lesson.Group.StudentCount;

        private bool IsRoomTaken(BookingDTO dto)
        {
            List<Booking> bookingsOnTheSameDay = new BookingDAL().GetBookingsOnDay(dto.StartTime);
            return bookingsOnTheSameDay.Any(b => b.Id != dto.BookingId
            && b.RoomId == dto.RoomId
            && BookingRules.Overlaps(dto.StartTime, dto.EndTime, b.StartTime, b.EndTime));
        }
    }
}
