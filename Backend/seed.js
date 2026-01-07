import mongoose from "mongoose";
import doctorModel from "./models/doctorModel.js";
import bcrypt from "bcrypt";
import "dotenv/config";

const doctors = [
    {
        name: "Dr. Richard James",
        speciality: "General physician",
        degree: "MBBS",
        experience: "4 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 50,
        address: {
            line1: "17th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534816/doc1_aropml.png"
    },
    {
        name: "Dr. Emily Larson",
        speciality: "Gynecologist",
        degree: "MBBS",
        experience: "3 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 60,
        address: {
            line1: "27th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534816/doc2_uvgg5s.png"
    },
    {
        name: "Dr. Sarah Patel",
        speciality: "Dermatologist",
        degree: "MBBS",
        experience: "1 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 30,
        address: {
            line1: "37th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534816/doc2_uvgg5s.png"
    },
    {
        name: "Dr. Christopher Lee",
        speciality: "Pediatricians",
        degree: "MBBS",
        experience: "2 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 40,
        address: {
            line1: "47th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534816/doc4_tifvyy.png"
    },
    {
        name: "Dr. Jennifer Garcia",
        speciality: "Neurologist",
        degree: "MBBS",
        experience: "4 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 50,
        address: {
            line1: "57th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534816/doc5_q4wh4j.png"
    },
    {
        name: "Dr. Andrew Williams",
        speciality: "Gastroenterologist",
        degree: "MBBS",
        experience: "4 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 50,
        address: {
            line1: "57th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534817/doc6_ssdtsw.png"
    },
    {
        name: "Dr. Christopher Davis",
        speciality: "General physician",
        degree: "MBBS",
        experience: "4 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 50,
        address: {
            line1: "17th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534817/doc8_my9sz7.png"
    },
    {
        name: "Dr. Timothy White",
        speciality: "Gynecologist",
        degree: "MBBS",
        experience: "3 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 60,
        address: {
            line1: "27th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534817/doc8_my9sz7.png"
    },
    {
        name: "Dr. Ava Mitchell",
        speciality: "Dermatologist",
        degree: "MBBS",
        experience: "1 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 30,
        address: {
            line1: "37th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534817/doc9_pw5edy.png"
    },
    {
        name: "Dr. Jeffrey King",
        speciality: "Pediatricians",
        degree: "MBBS",
        experience: "2 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 40,
        address: {
            line1: "47th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534817/doc10_zl6p66.png"
    },
    {
        name: "Dr. Zoe Kelly",
        speciality: "Neurologist",
        degree: "MBBS",
        experience: "4 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 50,
        address: {
            line1: "57th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534817/doc11_zuscx0.png"
    },
    {
        name: "Dr. Patrick Harris",
        speciality: "Gastroenterologist",
        degree: "MBBS",
        experience: "4 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 50,
        address: {
            line1: "57th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534817/doc11_zuscx0.png"
    },
    {
        name: "Dr. Chloe Evans",
        speciality: "General physician",
        degree: "MBBS",
        experience: "4 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 50,
        address: {
            line1: "17th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534818/doc13_tb0njr.png"
    },
    {
        name: "Dr. Ryan Martinez",
        speciality: "Gynecologist",
        degree: "MBBS",
        experience: "3 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 60,
        address: {
            line1: "27th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534818/doc14_g0ucgo.png"
    },
    {
        name: "Dr. Amelia Hill",
        speciality: "Dermatologist",
        degree: "MBBS",
        experience: "1 Years",
        about:
            "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
        fees: 30,
        address: {
            line1: "37th Cross, Richmond",
            line2: "Circle, Ring Road, London",
        },
        image: "https://res.cloudinary.com/dosmnjrem/image/upload/v1765534818/doc15_x2c3ci.png"
    },
];

const seedDoctors = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
        console.log("Connected to MongoDB via seed script");

        // Clear existing doctors to avoid duplicates if re-run
        await doctorModel.deleteMany({});
        console.log("Cleared existing doctors");

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        const doctorsWithData = doctors.map((doc, index) => ({
            ...doc,
            email: `doctor${index + 1}@prescripto.com`,
            password: hashedPassword,
            image: doc.image || "https://placehold.co/400", // Use mapped image or placeholder
            date: Date.now(),
            available: true,
            slots_booked: {}
        }));

        await doctorModel.insertMany(doctorsWithData);
        console.log("Doctors added successfully");

        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDoctors();
