export type Room = {
    roomId: number;
    capacity: number;
    roomName: string;
    roomType: string;
    floor: number;
    bookingsCount?: number;
};
export type Group = {
    groupId: number;
    groupName: string;
    studentCount: number;
    lessonsCount?: number;
};
export type Lesson = {
    lessonId: number;
    lessonName: string;
    requiredRoomType: string;
    groupName: string;
    studentCount: number;
};
export type Booking = {
    id: number;
    roomId: number;
    lessonId: number;
    startTime: string;
    endTime: string;
};

export type SearchCriteria = {
    lessonId: number;
    date: string;
    startTime: string;
    endTime: string;
}
