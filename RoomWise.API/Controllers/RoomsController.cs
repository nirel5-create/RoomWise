using Microsoft.AspNetCore.Mvc;
using RoomWise.BL;
using RoomWise.Entities;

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
        public ActionResult<List<Room>> Get()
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
        public ActionResult<Room> Get(int id)
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                Room room = roomBL.Get(id);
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
        public ActionResult<List<Room>> GetByMinCapacity(int minCapacity)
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
        public ActionResult<Room> Post([FromBody] Room room)
        {
            try
            {
                RoomBL roomBL = new RoomBL();
                if (roomBL.AddNew(room) == OperationResult.Invalid)
                    return BadRequest(InvalidRoomMessage);
                return CreatedAtAction(nameof(Get), new { id = room.Id }, room);
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to add room");
            }
        }

        // PUT api/<RoomsController>/5
        [HttpPut("{id}")]
        public ActionResult Put([FromRoute] int id, [FromBody] Room updatedRoom)
        {
            try
            {
                updatedRoom.Id = id;
                RoomBL roomBL = new RoomBL();
                OperationResult updateRoom = roomBL.Update(updatedRoom);
                if (updateRoom == OperationResult.Invalid)
                    return BadRequest(InvalidRoomMessage);

                if (updateRoom == OperationResult.NotFound)
                    return NotFound($"Room {updatedRoom.Id} was not found");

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
    }
}