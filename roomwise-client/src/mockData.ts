import type { Room, Group, Lesson } from "./types";

export const rooms: Room[] = [
    { roomId: 1, capacity: 20, roomName: "C101", roomType: "Computers", floor: 1, },
    { roomId: 2, capacity: 40, roomName: "G1", roomType: "Gym", floor: 2 },
    { roomId: 3, capacity: 50, roomName: "A1", roomType: "Classroom", floor: 3 }
];

export const groups: Group[] = [
    { groupId: 1, groupName: "SWE", studentCount: 6 },
    { groupId: 2, groupName: "PE", studentCount: 10 },
    { groupId: 3, groupName: "E", studentCount: 20 }
];

export const lessons: Lesson[] = [
    { id: 1, lessonName: ".NETCORE", groupId: 1, requiredRoomType: "Computers" },
    { id: 2, lessonName: "Basketball", groupId: 2, requiredRoomType: "Gym" },
    { id: 3, lessonName: "Didactics", groupId: 3, requiredRoomType: "Classroom" }
];

export const roomTypes = ["Computers", "Gym", "Classroom"];
