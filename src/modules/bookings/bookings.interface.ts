export interface IBooking {
    id: number;
    event_id: number;
    title: string;
    date: Date;
    location: string;
    tickets_booked: number;
    total_price: string;
    status: string;
    created_at: Date;
}

export interface IBookingCreation{
    event_id:number,
    tickets_booked:number
}