export type Room = {
    roomId: number;
    capacity: number;
    roomName: string;
    roomType: string;
    floor: number;
    bookingsCount?: number;
};
export type Group = {
    id: number;
    groupName: string;
    studentCount: number;
};
export type Lesson = {
    id: number;
    lessonName: string;
    groupId: number;
    requiredRoomType: string;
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
