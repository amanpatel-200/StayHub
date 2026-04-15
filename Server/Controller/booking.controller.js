import Booking from "../Models/booking.model.js";
import Listing from "../Models/listing.model.js";
import User from "../Models/user.model.js";
export const createBooking = async (req, res) => {
  try {
    let { id } = req.params;
    let { checkIn, checkOut, totalRent } = req.body;

    let listing = await Listing.findById(id);

    if (!listing) {
      return res.status(400).json({ message: "Listing is not found" });
    }
    if (new Date(checkIn) >= new Date(checkOut)) {
      return res
        .status(400)
        .json({ message: "Invalid checkIn or CheckOut Date" });
    }
    let existingBooking = await Booking.findOne({
      listing: id,
      $or: [
        {
          checkIn: { $lt: new Date(checkOut) },
          checkOut: { $gt: new Date(checkIn) },
        },
      ],
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Listing already booked for selected dates",
      });
    }
    let booking = await Booking.create({
      checkIn,
      checkOut,
      totalRent,
      host: listing.host,
      guest: req.userId,
      listing: listing._id,
    });
    await booking.populate("host","email")
    let user = await User.findByIdAndUpdate(
      req.userId,
      {
        $push: {
          booking: listing,
        },
      },
      { new: true },
    );
    listing.guest = req.userId;
   
    await listing.save();
    return res.status(201).json({ message: "Booking is Created", booking });
  } catch (error) {
    return res.status(500).json({ message: `booking error ${error}` });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params; // bookingId

    // 🔹 Find booking
    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

   

    // 🔹 Remove booking from guest
    await User.findByIdAndUpdate(
      booking.guest,
      {
        $pull: { booking: booking.listing }  // ⭐ main fix
      },
      { new: true }
    );


    // 🔹 Delete booking
    await Booking.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Booking cancelled successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Cancel booking error",
      error: error.message
    });
  }
};

export const getOwnerBookings = async (req, res) => {
  try {
    let bookings = await Booking.find({
      host: req.userId,
    })
      .populate("listing") // listing details
      .populate("guest"); // user details

    return res.status(200).json({
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching bookings",
      error: error.message,
    });
  }
};
