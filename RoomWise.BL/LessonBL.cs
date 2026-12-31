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
    public class LessonBL
    {
        private static readonly IMapper _mapper = new MapperConfiguration(cfg =>
        {
            cfg.CreateMap<Lesson, LessonDTO>()
            .ForMember(dest => dest.LessonId, opt => opt.MapFrom(src => src.Id))
            .ForMember(dest => dest.GroupName, opt => opt.MapFrom(src => src.Group.GroupName))
            .ForMember(dest => dest.StudentCount, opt => opt.MapFrom(src => src.Group.StudentCount));
        }).CreateMapper();

        public List<LessonDTO> GetAll()
        {
            LessonDAL lessonDAL = new LessonDAL();
            return _mapper.Map<List<LessonDTO>>(lessonDAL.GetAll());
        }

        public LessonDTO Get(int id)
        {
            LessonDAL lessonDAL = new LessonDAL();
            return _mapper.Map<LessonDTO>(lessonDAL.Get(id));
        }
    }
}