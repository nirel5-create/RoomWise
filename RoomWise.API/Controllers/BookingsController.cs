using Microsoft.AspNetCore.Mvc;
using RoomWise.BL;
using RoomWise.DTO;

namespace RoomWise.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookingsController : ControllerBase
    {
        [HttpGet]
        public ActionResult<List<BookingDTO>> Get()
        {
            try
            {
                return new BookingBL().GetAll();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load bookings");
            }
        }

        [HttpGet("{id}")]
        public ActionResult<BookingDTO> Get(int id)
        {
            try
            {
                BookingDTO booking = new BookingBL().Get(id);
                if (booking == null) return NotFound($"Booking {id} was not found");
                return booking;
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load the booking");
            }
        }

        [HttpPost]
        public ActionResult<BookingDTO> Post([FromBody] BookingDTO booking)
        {
            try
            {
                OperationResult result = new BookingBL().AddNew(booking);
                if (result != OperationResult.Success) return ToErrorResponse(result);
                return CreatedAtAction(nameof(Get), new { id = booking.BookingId }, booking);
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to add the booking");
            }
        }

        [HttpPut("{id}")]
        public ActionResult Put([FromRoute] int id, [FromBody] BookingDTO booking)
        {
            try
            {
                booking.BookingId = id;
                OperationResult result = new BookingBL().Update(booking);
                if (result != OperationResult.Success) return ToErrorResponse(result);
                return NoContent();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to update the booking");
            }
        }

        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            try
            {
                OperationResult result = new BookingBL().Delete(id);
                if (result != OperationResult.Success) return ToErrorResponse(result);
                return NoContent();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to delete the booking");
            }
        }

        // Translates a BL result to an HTTP error, in one place for all actions
        private ActionResult ToErrorResponse(OperationResult result) => result switch
        {
            OperationResult.NotFound => NotFound("The booking, room or lesson was not found"),
            OperationResult.InUse => Conflict("The room is already booked at this time"),
            _ => BadRequest("Invalid booking: check the times, the room type and the capacity")
        };
    }
}