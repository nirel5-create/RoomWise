using Microsoft.AspNetCore.Mvc;
using RoomWise.BL;
using RoomWise.DTO;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace RoomWise.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RoomsController : ControllerBase
    {
        private const string InvalidRoomMessage =
        "Invalid room data: capacity must be greater than 0, room name is required (up to 50 characters), and room type must be valid";

        // GET: api/<RoomsController>
        [HttpGet]
        public ActionResult<List<RoomDTO>> Get()
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                return roomBL.GetAll();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load rooms");
            }

        }

        // GET api/<RoomsController>/5
        [HttpGet("{id}")]
        public ActionResult<RoomDTO> Get(int id)
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                RoomDTO room = roomBL.Get(id);
                if (room == null)
                {
                    return NotFound($"Room {id} was not found");
                }
                else
                {
                    return room;
                }
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load the room");
            }
        }

        [HttpGet("capacity/{minCapacity}")]
        public ActionResult<List<RoomDTO>> GetByMinCapacity(int minCapacity)
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                return roomBL.GetByMinCapacity(minCapacity);
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load rooms");
            }
        }

        // POST api/<RoomsController>
        [HttpPost]
        public ActionResult<RoomDTO> Post([FromBody] RoomDTO room)
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                if (roomBL.AddNew(room) == OperationResult.Invalid)
                    return BadRequest(InvalidRoomMessage);
                return CreatedAtAction(nameof(Get), new { id = room.RoomId }, room);
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to add room");
            }
        }

        // PUT api/<RoomsController>/5
        [HttpPut("{id}")]
        public ActionResult Put([FromRoute] int id, [FromBody] RoomDTO updatedRoom)
        {
            try
            {
                updatedRoom.RoomId = id;
                RoomBL roomBL = new RoomBL();
                OperationResult updateRoom = roomBL.Update(updatedRoom);
                if (updateRoom == OperationResult.Invalid)
                    return BadRequest(InvalidRoomMessage);

                if (updateRoom == OperationResult.NotFound)
                    return NotFound($"Room {updatedRoom.RoomId} was not found");

                return NoContent();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to update the room");
            }
        }

        // DELETE api/<RoomsController>/5
        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                OperationResult roomDeleted = roomBL.Delete(id);
                if (roomDeleted == OperationResult.NotFound)
                {
                    return NotFound($"Room {id} was not found");
                }
                if (roomDeleted == OperationResult.InUse)
                {
                    return Conflict($"Room {id} has bookings");
                }
                return NoContent();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to delete room");
            }
        }

        // GET api/Rooms/types
        [HttpGet("types")]
        public ActionResult<List<RoomTypeDTO>> GetRoomTypes()
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                return roomBL.GetRoomTypes();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load room types");
            }
        }
    }
}