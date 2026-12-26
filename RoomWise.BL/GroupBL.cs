using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using AutoMapper;
using RoomWise.DTO;
using RoomWise.DAL;
using RoomWise.Entities;

namespace RoomWise.BL
{
    public class GroupBL : ICRUD<GroupDTO>
    {
        private static readonly IMapper _mapper = new MapperConfiguration(cfg =>
        {
            cfg.CreateMap<Group, GroupDTO>()
            .ForMember(dest => dest.GroupId, opt => opt.MapFrom(src => src.Id))
            .ForMember(dest => dest.LessonsCount, opt => opt.MapFrom(src => src.Lessons.Count()))
            .ReverseMap();
        }).CreateMapper();
        public OperationResult AddNew(GroupDTO dto)
        {
            Group entity = _mapper.Map<Group>(dto);
            if (!IsValid(entity))
                return OperationResult.Invalid;
            GroupDAL groupDAL = new GroupDAL();
            groupDAL.AddNew(entity);
            dto.GroupId = entity.Id;
            return OperationResult.Success;
        }

        public OperationResult Delete(int id)
        {
            GroupDAL groupDAL = new GroupDAL();
            if (groupDAL.Get(id) == null)
            {
                return OperationResult.NotFound;
            }
            if (groupDAL.HasLessons(id))
            {
                return OperationResult.InUse;
            }
            groupDAL.Delete(id);
            return OperationResult.Success;
        }

        public GroupDTO Get(int id)
        {
            GroupDAL groupDAL = new GroupDAL();
            Group group = groupDAL.Get(id);
            return _mapper.Map<GroupDTO>(group);
        }

        public List<GroupDTO> GetAll()
        {
            GroupDAL groupDAL = new GroupDAL();
            return _mapper.Map<List<GroupDTO>>(groupDAL.GetAll());

        }

        public OperationResult Update(GroupDTO dto)
        {
            Group entity = _mapper.Map<Group>(dto);
            if (!IsValid(entity))
            {
                return OperationResult.Invalid;
            }
            GroupDAL groupDAL = new GroupDAL();
            bool found = groupDAL.Update(entity);
            if (!found)
            {
                return OperationResult.NotFound;
            }
            return OperationResult.Success;
        }
        private bool IsValid(Group group)
        {
            if (group.StudentCount <= 0) return false;

            if (string.IsNullOrWhiteSpace(group.GroupName) || group.GroupName.Length > 50) return false;

            return true;
        }
    }
}
