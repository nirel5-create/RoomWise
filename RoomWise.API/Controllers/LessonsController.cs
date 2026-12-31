using Microsoft.AspNetCore.Mvc;
using RoomWise.BL;
using RoomWise.DTO;

namespace RoomWise.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LessonsController : ControllerBase
    {
        // GET: api/Lessons
        [HttpGet]
        public ActionResult<List<LessonDTO>> Get()
        {
            try
            {
                LessonBL lessonBL = new LessonBL();
                return lessonBL.GetAll();
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load lessons");
            }
        }

        // GET api/Lessons/5
        [HttpGet("{id}")]
        public ActionResult<LessonDTO> Get(int id)
        {
            try
            {
                LessonBL lessonBL = new LessonBL();
                LessonDTO lesson = lessonBL.Get(id);
                if (lesson == null)
                {
                    return NotFound($"Lesson {id} was not found");
                }
                return lesson;
            }
            catch (Exception)
            {
                return StatusCode(500, "Failed to load the lesson");
            }
        }
    }
}
