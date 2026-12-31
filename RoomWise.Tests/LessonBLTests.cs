using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using RoomWise.BL;
using RoomWise.DTO;
using Xunit;

namespace RoomWise.Tests
{
    public class LessonBLTests
    {
        [Fact]
        public void GetAll_ReturnsLessonsWithGroupDetails()
        {
            // Arrange: prepare what we need
            LessonBL lessonBL = new LessonBL();

            // Act: run the function we are testing
            List<LessonDTO> lessons = lessonBL.GetAll();

            // Assert: check the result
            Assert.NotEmpty(lessons);
            Assert.All(lessons, l => Assert.False(string.IsNullOrEmpty(l.GroupName)));
            Assert.All(lessons, l => Assert.True(l.StudentCount > 0));
        }

        [Fact]
        public void Get_UnknownId_ReturnsNull()
        {
            LessonBL lessonBL = new LessonBL();

            LessonDTO lesson = lessonBL.Get(0);

            Assert.Null(lesson);
        }
    }
}
