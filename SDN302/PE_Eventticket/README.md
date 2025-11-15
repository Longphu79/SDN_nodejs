http://localhost:3000/auth/register
{ "username": "admin", "password": "123456", "role": "admin" }
{ "username": "alice", "password": "123456" "role": "customer"}

http://localhost:3000/auth/login 
admin: {"username": "admin_2", "password": "123456"}
Customer: { "username": "alice", "password": "123456" }

http://localhost:3000/events //tao event (phai la admin)
{
  "name": "FPT Tech Conference 2025",
  "date": "2025-11-20",
  "location": "FPT University Da Nang",
  "ticketPrice": 150000,
  "totalSeats": 200,
  "availableSeats": 200
}

http://localhost:3000/users/userID //xoa user

http://localhost:3000/bookings // tao booking
{
    "eventId": "6904378f130eba3f67f7e1bb",
    "quantity": "1",
    "totalCost":"150000",
    "status": "active",
    "bookingDate": ""
}