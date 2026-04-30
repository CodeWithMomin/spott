import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { QrCode } from "lucide-react";
import { rangeIncludesDate } from "react-day-picker";

export default defineSchema({
    users:defineTable({
        name:v.string(),
        tokenIdentifier:v.string(),
        email:v.string(),
        imageUrl:v.optional(v.string()),
        hasCompletedOnBoarding:v.boolean(),
        location:v.optional(v.object({
            city:v.string(),
            state:v.optional(v.string()),
            country:v.string()
        })),
        interests:v.optional(v.array(v.string())),       
        freeEventsCreated:v.number(),
        createdAt:v.number(),
        updatedAt:v.number()
    }).index("by_token",["tokenIdentifier"]),

    events:defineTable({
            title:v.string(),
            description:v.string(),
            slug:v.string(),
            organizerName:v.string(),
            organizerId:v.id("users"),

            category:v.string(),
            tags:v.array(v.string()),
            startDate:v.number(),
            endDate:v.number(),
            timezone:v.string(),

            venue:v.optional(v.string()),
            address:v.optional(v.string()),
            city:v.string(),
            state:v.optional(v.string()),
            capacity:v.number(),
            ticketType:v.union(v.literal("free"),v.literal("paid")),
            ticketPrice:v.optional(v.number()),
            registrationCount:v.number(),

            coverImage:v.optional(v.string()),
            themeColor:v.optional(v.string()),

            createdAt:v.number(),
            updatedAt:v.number()


    }).index("by_orginazar",["organizerId"]).index("by_category",["category"])
    .index("by_startDate",["startDate"]).index("by_slug",["slug"])
    .index("search_title",{searchField:"title"}),


    
    registrations:defineTable({
        eventId:v.id("events"),
        userID:v.id("users"),
        attendeeName:v.string(),
        attendeeEmail:v.string(),

        QrCode:v.string(),
        checkedIn:v.boolean(),
        checkedInAt:v.optional(v.number()),
        status:v.union(v.literal("confirmed"),v.literal("cancalled")),
        registeredAt:v.number(),
    }).index("by_event",["eventId"])
    .index("by_user",["userId"])
    .index("by_event_user",["eventId","userId"])
    .index("by_qrCode",["QrCode"])


    
})