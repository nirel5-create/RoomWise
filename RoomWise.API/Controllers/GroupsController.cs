using Microsoft.AspNetCore.Mvc;
using RoomWise.BL;
using RoomWise.DTO;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace RoomWise.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GroupsController : ControllerBase
    {
        private const string InvalidGroupMessage =
        "Invalid group data: student count must be greater than 0, group name is required (up to 50 characters)";

        // GET: api/<GroupsController>
        [HttpGet]
        public ActionResult<List<GroupDTO>> Get()
        {
            try
            {
                GroupBL groupBL = new GroupBL();
                return groupBL.GetAll();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load Groups");
            }

        }

        // GET api/<GroupsController>/5
        [HttpGet("{id}")]
        public ActionResult<GroupDTO> Get(int id)
        {
            try
            {
                GroupBL groupBL = new GroupBL();
                GroupDTO group = groupBL.Get(id);
                if (group == null)
                {
                    return NotFound($"Group {id} was not found");
                }
                else
                {
                    return group;
                }
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load the group");
            }
        }

        // POST api/<GroupsController>
        [HttpPost]
        public ActionResult<GroupDTO> Post([FromBody] GroupDTO group)
        {
            try
            {
                GroupBL groupBL = new GroupBL();
                if (groupBL.AddNew(group) == OperationResult.Invalid)
                    return BadRequest(InvalidGroupMessage);
                return CreatedAtAction(nameof(Get), new { id = group.GroupId }, group);
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to add group");
            }
        }

        // PUT api/<GroupsController>/5
        [HttpPut("{id}")]
        public ActionResult Put([FromRoute] int id, [FromBody] GroupDTO updatedGroup)
        {
            try
            {
                updatedGroup.GroupId = id;
                GroupBL groupBL = new GroupBL();
                OperationResult updateGroup = groupBL.Update(updatedGroup);
                if (updateGroup == OperationResult.Invalid)
                    return BadRequest(InvalidGroupMessage);

                if (updateGroup == OperationResult.NotFound)
                    return NotFound($"Group {updatedGroup.GroupId} was not found");

                return NoContent();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to update the group");
            }
        }

        // DELETE api/<GroupsController>/5
        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            try
            {
                GroupBL groupBL = new GroupBL();
                OperationResult groupDeleted = groupBL.Delete(id);
                if (groupDeleted == OperationResult.NotFound)
                {
                    return NotFound($"Group {id} was not found");
                }
                if (groupDeleted == OperationResult.InUse)
                {
                    return Conflict($"Group {id} has lessons");
                }
                return NoContent();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to delete group");
            }
        }
    }
}
