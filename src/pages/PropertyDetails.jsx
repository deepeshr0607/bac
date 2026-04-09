import { useState, useMemo, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useWishlist } from '../context/WishlistContext';
import { enquiriesAPI, propertiesAPI } from '../services/api';

/* ──────────────────────────────────────
   ALL PROPERTIES — Buy, Rent, PG, Commercial
   ────────────────────────────────────── */
const ALL_PROPERTIES = [
  // ── BUY ──
  { id:1, purpose:'buy', type:'Residential', status:'For Sale', price:4500000, title:'Modern 3BHK Apartment', location:'Andheri West, Mumbai', address:'Tower B, Lodha Supremus, Andheri West, Mumbai 400053', features:['3 BHK','1,200 sqft','2 Bath','Parking'], image:'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/210265/pexels-photo-210265.jpeg?auto=compress&cs=tinysrgb&w=800'], badge:'New', bedrooms:3, bathrooms:2, balconies:1, carpetArea:'1,200', floorNumber:12, totalFloors:25, facing:'North-East', ownership:'Freehold', furnishing:'Semi-Furnished', flooring:'Vitrified Tiles', parking:'1 Covered + 1 Open', waterSource:'Municipal + Borewell', powerBackup:'Full', transaction:'New Property', description:'A beautifully designed 3BHK apartment in the heart of Andheri West. This premium property features modern amenities, spacious rooms with ample natural light, and is located close to metro station, schools, and hospitals.', highlights:['North-East Facing','Corner Property','Overlooking Park','Close to Metro Station','Prime Location','Vastu Compliant'], furnishingItems:['Beds','Wardrobe','Fan','Geyser','Light','AC','Modular Kitchen'], amenities:['Maintenance Staff','Water Storage','Park','Visitor Parking','Rain Water Harvesting','Gym','Swimming Pool','CCTV','Intercom','Power Backup'], dealer:{ name:'Vikram Properties', company:'Vikram Real Estate Pvt. Ltd.', image:'https://randomuser.me/api/portraits/men/45.jpg', phone:'+91 98765 43210' } },

  { id:2, purpose:'buy', type:'Villa', status:'For Sale', price:12000000, title:'Luxury Villa with Pool', location:'Whitefield, Bangalore', address:'Plot 42, Palm Meadows, Whitefield, Bangalore 560066', features:['4 BHK','3,500 sqft','4 Bath','Garden'], image:'https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=800'], badge:'Premium', bedrooms:4, bathrooms:4, balconies:2, carpetArea:'3,500', floorNumber:0, totalFloors:2, facing:'East', ownership:'Freehold', furnishing:'Fully Furnished', flooring:'Italian Marble', parking:'2 Covered + 2 Open', waterSource:'Municipal + Borewell + Tanker', powerBackup:'Full', transaction:'Resale', description:'An exquisite luxury villa with a private pool, landscaped garden, and premium interiors. This 4BHK villa offers unparalleled luxury with Italian marble flooring, designer modular kitchen, and smart home automation.', highlights:['Private Swimming Pool','Landscaped Garden','Smart Home','East Facing','Gated Community','24/7 Security'], furnishingItems:['Beds','Wardrobe','Fan','Geyser','Light','AC','TV','Sofa','Dining Table','Microwave'], amenities:['Maintenance Staff','Water Storage','Park','Visitor Parking','Rain Water Harvesting','Gym','Swimming Pool','Clubhouse','CCTV','Intercom','Power Backup','Playground'], dealer:{ name:'Priya Homes', company:'Priya Real Estate Group', image:'https://randomuser.me/api/portraits/women/32.jpg', phone:'+91 91234 56789' } },

  { id:3, purpose:'buy', type:'Residential', status:'Under Construction', price:3500000, title:'2BHK Smart Home', location:'Hinjewadi, Pune', address:'Wing C, Godrej Infinity, Hinjewadi Phase 1, Pune 411057', features:['2 BHK','900 sqft','2 Bath','Gym'], image:'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/275484/pexels-photo-275484.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=800'], badge:'New', bedrooms:2, bathrooms:2, balconies:1, carpetArea:'900', floorNumber:8, totalFloors:20, facing:'South-East', ownership:'Freehold', furnishing:'Unfurnished', flooring:'Vitrified Tiles', parking:'1 Covered', waterSource:'Municipal', powerBackup:'Partial', transaction:'New Property', description:'A smart 2BHK apartment in the IT hub of Pune, offering modern amenities and excellent connectivity. Perfect for young professionals and small families.', highlights:['IT Hub Location','Overlooking Main Road','Possession 2027','Close to IT Parks'], furnishingItems:['Fan','Light'], amenities:['Water Storage','Park','Visitor Parking','Gym','CCTV','Power Backup'], dealer:{ name:'Godrej Properties', company:'Godrej Properties Ltd.', image:'https://randomuser.me/api/portraits/men/55.jpg', phone:'+91 88888 99999' } },

  { id:4, purpose:'buy', type:'Commercial', status:'For Sale', price:8500000, title:'Commercial Office Space', location:'Cyber City, Gurugram', address:'Tower 3, DLF Cyber Hub, Gurugram 122002', features:['Open Plan','2,800 sqft','Conference','Parking'], image:'https://images.pexels.com/photos/1170686/pexels-photo-1170686.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/1170686/pexels-photo-1170686.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800'], bedrooms:0, bathrooms:2, carpetArea:'2,800', floorNumber:15, totalFloors:30, facing:'North', ownership:'Leasehold', furnishing:'Unfurnished', flooring:'Carpet Tiles', parking:'4 Covered', waterSource:'Municipal', powerBackup:'Full', transaction:'New Property', description:'A premium commercial office space in the heart of Cyber City, Gurugram. Ideal for IT companies, startups, and corporate offices with excellent infrastructure and connectivity.', highlights:['Prime Business District','Metro Connectivity','24/7 Power Backup','High-Speed Elevators'], furnishingItems:[], amenities:['Maintenance Staff','Visitor Parking','CCTV','Power Backup','Fire Safety','Cafeteria','Conference Hall'], dealer:{ name:'DLF Realty', company:'DLF Ltd.', image:'https://randomuser.me/api/portraits/men/60.jpg', phone:'+91 99000 11000' } },

  { id:5, purpose:'buy', type:'Residential', status:'Ready to Move', price:5500000, title:'Premium Penthouse', location:'Bandra, Mumbai', address:'Floor 18, Bandra Heights, Bandra West, Mumbai 400050', features:['3 BHK','1,600 sqft','3 Bath','Terrace'], image:'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=800'], bedrooms:3, bathrooms:3, balconies:2, carpetArea:'1,600', floorNumber:18, totalFloors:20, facing:'West', ownership:'Freehold', furnishing:'Fully Furnished', flooring:'Wooden Flooring', parking:'2 Covered', waterSource:'Municipal + Borewell', powerBackup:'Full', transaction:'Resale', description:'A stunning sea-facing penthouse in Bandra with panoramic views, premium wooden flooring, and a private terrace garden.', highlights:['Sea Facing','Private Terrace','Panoramic View','Premium Locality','Celebrity Neighbourhood'], furnishingItems:['Beds','Wardrobe','Fan','Geyser','Light','AC','TV','Sofa','Modular Kitchen'], amenities:['Maintenance Staff','Water Storage','Park','Visitor Parking','Gym','Swimming Pool','CCTV','Intercom','Power Backup','Concierge'], dealer:{ name:'Mumbai Realty', company:'Mumbai Premium Realty', image:'https://randomuser.me/api/portraits/men/48.jpg', phone:'+91 97654 32100' } },

  { id:6, purpose:'buy', type:'Plot', status:'For Sale', price:2200000, title:'Residential Plot', location:'Electronic City, Bangalore', address:'Survey No. 45, Electronic City Phase 2, Bangalore 560100', features:['2,400 sqft','Corner Plot','East Facing','Approved'], image:'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800'], carpetArea:'2,400', facing:'East', ownership:'Freehold', transaction:'Resale', description:'A prime corner residential plot in Electronic City, Bangalore, with clear title and all approvals in place. Ideal for building your dream home in the IT corridor.', highlights:['Corner Plot','East Facing','Clear Title','BBMP Approved','Close to IT Parks','Gated Layout'], furnishingItems:[], amenities:['Park','24/7 Security','Underground Drainage','Street Lights','Wide Roads'], dealer:{ name:'Bangalore Plots', company:'BG Land Developers', image:'https://randomuser.me/api/portraits/men/38.jpg', phone:'+91 96543 21000' } },

  // ── RENT ──
  { id:7, purpose:'rent', type:'Residential', status:'Available', price:200000, title:'Furnished 2BHK for Rent', location:'Koramangala, Bangalore', address:'Flat 302, Prestige Ozone, 3rd Cross, Koramangala, Bangalore 560034', features:['2 BHK','1,000 sqft','Furnished','WiFi'], image:'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/275484/pexels-photo-275484.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800'], bedrooms:2, bathrooms:2, balconies:1, carpetArea:'1,000', floorNumber:3, totalFloors:12, facing:'South', furnishing:'Fully Furnished', flooring:'Wooden Flooring', parking:'1 Covered', waterSource:'Municipal + Borewell', powerBackup:'Full', monthlyRent:'\u20B925,000', securityDeposit:'\u20B91,50,000', availableFrom:'Immediate', preferredTenants:'Family / Bachelors', leaseDuration:'11 months', description:'A beautifully furnished 2BHK in the heart of Koramangala with modern interiors, high-speed WiFi, and close proximity to restaurants, pubs, and IT parks.', highlights:['Fully Furnished','WiFi Included','Gated Community','Walking Distance to Forum Mall','Pet Friendly'], furnishingItems:['Beds','Wardrobe','Fan','Geyser','Light','AC','TV','Sofa','Washing Machine','Refrigerator','Modular Kitchen'], amenities:['Maintenance Staff','Water Storage','Park','Visitor Parking','Gym','CCTV','Power Backup','Intercom'], dealer:{ name:'Koramangala Rentals', company:'KG Property Solutions', image:'https://randomuser.me/api/portraits/women/55.jpg', phone:'+91 98765 11111' } },

  { id:8, purpose:'rent', type:'Commercial', status:'Available', price:500000, title:'Co-Working Office Space', location:'Connaught Place, Delhi', address:'2nd Floor, Statesman House, Barakhamba Road, CP, Delhi 110001', features:['Open Plan','1,500 sqft','AC','24/7 Access'], image:'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1170686/pexels-photo-1170686.jpeg?auto=compress&cs=tinysrgb&w=800'], carpetArea:'1,500', floorNumber:2, totalFloors:6, facing:'North', furnishing:'Fully Furnished', flooring:'Carpet Tiles', parking:'2 Covered', waterSource:'Municipal', powerBackup:'Full', monthlyRent:'\u20B91,20,000', securityDeposit:'\u20B93,60,000', availableFrom:'1st May 2026', leaseDuration:'36 months', leasePrice:'\u20B91,20,000/month', businessType:'IT / Consulting / Startup', description:'A premium co-working office space in Delhi\'s most prestigious business address. Fully furnished with ergonomic workstations, meeting rooms, and high-speed internet.', highlights:['Prime CP Location','Metro Adjacent','24/7 Access','High-Speed Internet','Conference Rooms'], furnishingItems:[], amenities:['Maintenance Staff','Visitor Parking','CCTV','Power Backup','Cafeteria','Conference Hall','Pantry','Reception'], dealer:{ name:'CP Workspaces', company:'Urban Office Solutions', image:'https://randomuser.me/api/portraits/men/42.jpg', phone:'+91 99876 54321' } },

  { id:9, purpose:'rent', type:'Residential', status:'Available', price:300000, title:'3BHK Family Apartment', location:'Jubilee Hills, Hyderabad', address:'Villa 15, My Home Bhooja, Road No. 36, Jubilee Hills, Hyderabad 500033', features:['3 BHK','1,400 sqft','Semi-Furnished','Club'], image:'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=800'], bedrooms:3, bathrooms:3, balconies:2, carpetArea:'1,400', floorNumber:5, totalFloors:15, facing:'East', furnishing:'Semi-Furnished', flooring:'Vitrified Tiles', parking:'1 Covered + 1 Open', waterSource:'Municipal + Borewell', powerBackup:'Full', monthlyRent:'\u20B935,000', securityDeposit:'\u20B92,10,000', availableFrom:'15th April 2026', preferredTenants:'Family Only', leaseDuration:'11 months', description:'A spacious 3BHK family apartment in the prestigious Jubilee Hills locality with clubhouse access, children\'s play area, and excellent connectivity.', highlights:['Premium Locality','Clubhouse Access','Children Play Area','24/7 Security','Close to Schools'], furnishingItems:['Wardrobe','Fan','Geyser','Light'], amenities:['Maintenance Staff','Water Storage','Park','Visitor Parking','Gym','Swimming Pool','Clubhouse','CCTV','Power Backup','Playground'], dealer:{ name:'Jubilee Rentals', company:'Hyderabad Property Zone', image:'https://randomuser.me/api/portraits/women/40.jpg', phone:'+91 91234 00000' } },

  // ── PG ──
  { id:10, purpose:'pg', type:'PG', status:'Available', price:100000, title:'Premium PG for Professionals', location:'HSR Layout, Bangalore', address:'No. 45, 14th Main, HSR Layout Sector 4, Bangalore 560102', features:['Single','Meals','WiFi','AC'], image:'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/275484/pexels-photo-275484.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/210265/pexels-photo-210265.jpeg?auto=compress&cs=tinysrgb&w=800'], facing:'West', furnishing:'Fully Furnished', monthlyRent:'\u20B912,000', securityDeposit:'\u20B924,000', availableFrom:'Immediate', sharingType:'Single Occupancy', foodIncluded:'Breakfast + Dinner', pgFor:'Male', description:'A premium PG accommodation in HSR Layout designed for working professionals. Single occupancy rooms with AC, attached bathroom, daily meals, high-speed WiFi, and housekeeping.', highlights:['AC Rooms','Attached Bathroom','Daily Meals','High-Speed WiFi','Housekeeping','Laundry Service'], furnishingItems:['Beds','Wardrobe','Fan','Geyser','Light','AC','TV'], amenities:['WiFi','Meals Included','Laundry','Power Backup','CCTV','Water Purifier','Parking','Housekeeping'], dealer:{ name:'HSR PG Hub', company:'Bangalore PG Solutions', image:'https://randomuser.me/api/portraits/men/35.jpg', phone:'+91 88000 77000' } },

  { id:11, purpose:'pg', type:'PG', status:'Available', price:100000, title:'Student PG Near Campus', location:'Powai, Mumbai', address:'Hiranandani Gardens, Lake Boulevard, Powai, Mumbai 400076', features:['Shared','Meals','Laundry','Study Room'], image:'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/275484/pexels-photo-275484.jpeg?auto=compress&cs=tinysrgb&w=800'], facing:'North', furnishing:'Fully Furnished', monthlyRent:'\u20B98,500', securityDeposit:'\u20B917,000', availableFrom:'Immediate', sharingType:'Triple Sharing', foodIncluded:'All 3 Meals', pgFor:'Male / Female', description:'An affordable student PG near IIT Bombay campus with triple sharing rooms, 3 meals a day, study room, and a supportive community environment.', highlights:['Near IIT Bombay','Study Room','3 Meals/Day','Laundry Included','Community Events','Safe Neighbourhood'], furnishingItems:['Beds','Wardrobe','Fan','Light','Study Desk'], amenities:['WiFi','Meals Included','Laundry','Study Room','Power Backup','CCTV','Water Purifier'], dealer:{ name:'Powai Student Living', company:'Student Stay Solutions', image:'https://randomuser.me/api/portraits/women/28.jpg', phone:'+91 77000 88000' } },

  // ── COMMERCIAL ──
  { id:12, purpose:'commercial', type:'Commercial', status:'For Sale', price:15000000, title:'Retail Shop Prime Location', location:'MG Road, Bangalore', address:'Shop No. 7, Ground Floor, Brigade Gateway, MG Road, Bangalore 560001', features:['Ground Floor','800 sqft','High Footfall','Parking'], image:'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800', gallery:['https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1170686/pexels-photo-1170686.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&w=800'], carpetArea:'800', floorNumber:0, totalFloors:5, facing:'South', ownership:'Freehold', furnishing:'Unfurnished', flooring:'Granite', parking:'Shared', waterSource:'Municipal', powerBackup:'Full', transaction:'New Property', leasePrice:'\u20B92,50,000/month', businessType:'Retail / F&B / Showroom', description:'A prime retail shop on MG Road, Bangalore\'s busiest commercial street. Ground floor with high footfall, ideal for restaurants, showrooms, fashion retail, or flagship stores.', highlights:['MG Road Frontage','Ground Floor','High Footfall Area','Metro Adjacent','Premium Address','Signage Visibility'], furnishingItems:[], amenities:['Visitor Parking','CCTV','Power Backup','Fire Safety','Loading Bay','Elevator Access'], dealer:{ name:'Brigade Realty', company:'Brigade Group', image:'https://randomuser.me/api/portraits/men/50.jpg', phone:'+91 98000 12000' } },
];

/* ── Helpers ── */
function formatPrice(p) {
  if (p >= 10000000) return `\u20B9${(p / 10000000).toFixed(2)} Cr`;
  if (p >= 100000) return `\u20B9${(p / 100000).toFixed(2)} Lakh`;
  return `\u20B9${p.toLocaleString('en-IN')}`;
}

const INFO_ICONS = { 'Transaction Type':'\uD83C\uDFF7\uFE0F', 'Ownership':'\uD83D\uDCCB', 'Flooring':'\uD83E\uDEB5', 'Furnishing':'\uD83D\uDECB\uFE0F', 'Parking':'\uD83C\uDD7F\uFE0F', 'Water Source':'\uD83D\uDCA7', 'Power Backup':'\u26A1', 'Facing':'\uD83E\uDDED', 'Floor':'\uD83C\uDFE2', 'Carpet Area':'\uD83D\uDCD0', 'Monthly Rent':'\uD83D\uDCB0', 'Security Deposit':'\uD83D\uDD12', 'Available From':'\uD83D\uDCC5', 'Preferred Tenants':'\uD83D\uDC65', 'Lease Duration':'\uD83D\uDCC6', 'Sharing Type':'\uD83D\uDECF\uFE0F', 'Food Included':'\uD83C\uDF7D\uFE0F', 'PG For':'\uD83D\uDC64', 'Lease Price':'\uD83D\uDCB0', 'Business Type':'\uD83C\uDFEA' };
const FURNISH_ICONS = { Beds:'\uD83D\uDECF\uFE0F', Wardrobe:'\uD83D\uDEAA', Fan:'\uD83C\uDF00', Geyser:'\uD83D\uDEBF', Light:'\uD83D\uDCA1', AC:'\u2744\uFE0F', TV:'\uD83D\uDCFA', Sofa:'\uD83D\uDECB\uFE0F', 'Dining Table':'\uD83C\uDF7D\uFE0F', Microwave:'\uD83D\uDCE6', 'Modular Kitchen':'\uD83C\uDF73', 'Washing Machine':'\uD83E\uDEE7', Refrigerator:'\uD83E\uDDCA', 'Study Desk':'\uD83D\uDCDA' };

/* build info rows based on purpose type */
function getInfoRows(p) {
  const rows = [];
  const add = (label, value) => { if (value) rows.push({ label, value }); };

  // common
  add('Carpet Area', p.carpetArea ? `${p.carpetArea} sq.ft` : '');
  add('Facing', p.facing);
  add('Furnishing', p.furnishing);

  if (p.purpose === 'buy') {
    add('Transaction Type', p.transaction);
    add('Ownership', p.ownership);
    add('Floor', p.floorNumber !== undefined && p.totalFloors ? `${p.floorNumber} of ${p.totalFloors}` : '');
    add('Flooring', p.flooring);
    add('Parking', p.parking);
    add('Water Source', p.waterSource);
    add('Power Backup', p.powerBackup);
  } else if (p.purpose === 'rent') {
    add('Monthly Rent', p.monthlyRent);
    add('Security Deposit', p.securityDeposit);
    add('Available From', p.availableFrom);
    add('Preferred Tenants', p.preferredTenants);
    add('Lease Duration', p.leaseDuration);
    add('Floor', p.floorNumber !== undefined && p.totalFloors ? `${p.floorNumber} of ${p.totalFloors}` : '');
    add('Flooring', p.flooring);
    add('Parking', p.parking);
    add('Power Backup', p.powerBackup);
  } else if (p.purpose === 'pg') {
    add('Monthly Rent', p.monthlyRent);
    add('Security Deposit', p.securityDeposit);
    add('Sharing Type', p.sharingType);
    add('Food Included', p.foodIncluded);
    add('PG For', p.pgFor);
    add('Available From', p.availableFrom);
  } else if (p.purpose === 'commercial') {
    add('Transaction Type', p.transaction);
    add('Ownership', p.ownership);
    add('Lease Price', p.leasePrice);
    add('Business Type', p.businessType);
    add('Floor', p.floorNumber !== undefined && p.totalFloors ? `${p.floorNumber === 0 ? 'Ground' : p.floorNumber} of ${p.totalFloors}` : '');
    add('Flooring', p.flooring);
    add('Parking', p.parking);
    add('Power Backup', p.powerBackup);
  }
  return rows;
}

function getPriceLabel(purpose) {
  if (purpose === 'rent') return 'Monthly Rent';
  if (purpose === 'pg') return 'Monthly Rent';
  if (purpose === 'commercial') return 'Price';
  return 'Price';
}

function getPurposeTag(purpose) {
  if (purpose === 'buy') return '\uD83C\uDFE0 Buy';
  if (purpose === 'rent') return '\uD83D\uDD11 Rent';
  if (purpose === 'pg') return '\uD83C\uDFE8 PG';
  if (purpose === 'commercial') return '\uD83C\uDFE2 Commercial';
  return purpose;
}

/* ══════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════ */

/* Save / Shortlist Button */
function SaveButton({ propertyId }) {
  const { toggleSave, isSaved } = useWishlist();
  const saved = isSaved(propertyId);
  return (
    <motion.button
      className={`pd-save-btn${saved ? ' saved' : ''}`}
      onClick={() => toggleSave(propertyId)}
      whileTap={{ scale: 0.9 }}
      title={saved ? 'Remove from Wishlist' : 'Save to Wishlist'}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill={saved ? '#e74c3c' : 'none'} stroke={saved ? '#e74c3c' : 'currentColor'} strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      {saved ? 'Saved' : 'Save'}
    </motion.button>
  );
}

export default function PropertyDetails() {
  const { id } = useParams();
  const staticProperty = useMemo(() => ALL_PROPERTIES.find(p => String(p.id) === id), [id]);
  const navigate = useNavigate();
  const [ownerUserId, setOwnerUserId] = useState(null);
  const [apiProperty, setApiProperty] = useState(null);
  const [loadingApi, setLoadingApi] = useState(true);

  const [activeImg, setActiveImg] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [enquiry, setEnquiry] = useState({ name: '', phone: '', userType: 'Individual', purpose: 'Self Use', message: 'I am interested in this property', agreed: false });
  const [enquirySent, setEnquirySent] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadingApi(true);
    (async () => {
      try {
        const p = await propertiesAPI.getById(id);
        if (!cancelled) {
          setApiProperty(p);
          setOwnerUserId(p?.user_id || null);
        }
      } catch {
        if (!cancelled) setApiProperty(null);
      } finally {
        if (!cancelled) setLoadingApi(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id]);

  const property = apiProperty || staticProperty;

  const contact = property?.owner || property?.dealer || null;
  const contactLabel =
    property?.purpose === 'pg'
      ? 'PG Owner'
      : (contact?.company ? 'Dealer' : 'Owner');
  const contactName = contact?.name || '—';
  const contactCompany = contact?.company || '';
  const contactPhone = contact?.phone || '+91 XXXXX XXXXX';
  const contactPhoto =
    contact?.photo ||
    (contact?.name
      ? `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&background=c4a574&color=fff&size=128`
      : null);

  const images = property
    ? (property.gallery && property.gallery.length > 0
      ? property.gallery
      : (property.images && property.images.length > 0 ? property.images : [property.image].filter(Boolean)))
    : [];

  /* Keyboard navigation for lightbox */
  const handleKeyDown = useCallback((e) => {
    if (!isLightboxOpen) return;
    if (e.key === 'ArrowLeft') setActiveImg(prev => (prev - 1 + images.length) % images.length);
    if (e.key === 'ArrowRight') setActiveImg(prev => (prev + 1) % images.length);
    if (e.key === 'Escape') setIsLightboxOpen(false);
  }, [isLightboxOpen, images.length]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // ownerUserId is resolved from apiProperty when available

  /* Lock body scroll when lightbox is open */
  useEffect(() => {
    if (isLightboxOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isLightboxOpen]);

  const goLightboxPrev = () => setActiveImg(prev => (prev - 1 + images.length) % images.length);
  const goLightboxNext = () => setActiveImg(prev => (prev + 1) % images.length);

  if (!property && !loadingApi) {
    return (
      <><Navbar />
        <div className="pp-success-page">
          <div className="pp-success-card"><div className="pp-success-icon">{'\uD83D\uDD0D'}</div><h1 className="pp-success-title">Property Not Found</h1><p className="pp-success-desc">The property you're looking for doesn't exist or has been removed.</p><Link to="/properties" className="btn-primary">Browse Properties</Link></div>
        </div>
        <Footer /></>
    );
  }

  if (!property && loadingApi) {
    return (
      <>
        <Navbar />
        <div className="pp-success-page">
          <div className="pp-success-card">
            <div className="pp-success-icon">⏳</div>
            <h1 className="pp-success-title">Loading property…</h1>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleEnquiry = async (e) => {
    e.preventDefault();
    if (!enquiry.name || !enquiry.phone || !enquiry.agreed) return;
    const data = { property_id: property.id, name: enquiry.name, phone: enquiry.phone, user_type: enquiry.userType, purpose: enquiry.purpose, message: enquiry.message };
    try {
      await enquiriesAPI.create(data);
    } catch (err) {
      console.error('Enquiry error:', err);
    }
    setEnquirySent(true);
  };

  const p = property;
  const infoRows = getInfoRows(p);

  // Determine price display
  const displayPrice =
    p.purpose === 'rent' || p.purpose === 'pg'
      ? (p.price ? `₹${Number(p.price).toLocaleString('en-IN')} /month` : '—')
      : formatPrice(Number(p.price || 0));
  const priceSubtext = p.purpose === 'rent' ? '/month'
    : p.purpose === 'pg' ? '/month'
    : p.carpetArea ? `\u20B9${Math.round(p.price / parseFloat(p.carpetArea.replace(',', '')))} / sq.ft` : '';

  return (
    <>
      <Navbar />
      <main className="pd-page">
        {/* Breadcrumb */}
        <div className="pd-breadcrumb">
          <Link to="/home">Home</Link> <span>/</span>
          <Link to="/properties">Properties</Link> <span>/</span>
          <span>{getPurposeTag(p.purpose)}</span> <span>/</span>
          <span>{p.title}</span>
        </div>

        <div className="pd-layout">
          {/* LEFT COLUMN */}
          <div className="pd-main">
            {/* Gallery */}
            <motion.div className="pd-gallery" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="pd-gallery-main" onClick={() => setIsLightboxOpen(true)} style={{ cursor: 'pointer' }}>
                <img src={images[activeImg]} alt={p.title} />
                {p.badge && <span className="pd-badge">{p.badge}</span>}
                <span className="pd-status">{p.status}</span>
                <span className="pd-purpose-tag">{getPurposeTag(p.purpose)}</span>
                <div className="pd-img-count">{'\uD83D\uDCF7'} {activeImg + 1} / {images.length}</div>
              </div>
              {images.length > 1 && (
                <div className="pd-gallery-thumbs">
                  {images.map((img, i) => (
                    <button key={i} className={`pd-thumb${activeImg === i ? ' active' : ''}`} onClick={() => setActiveImg(i)}>
                      <img src={img} alt={`View ${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Title & Price */}
            <motion.div className="pd-title-section" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="pd-title-row">
                <div>
                  <h1 className="pd-title">{p.title}</h1>
                  <p className="pd-location">{'\uD83D\uDCCD'} {p.location}</p>
                </div>
                <div className="pd-price-box">
                  <span className="pd-price">{displayPrice}</span>
                  {priceSubtext && <span className="pd-price-sqft">{priceSubtext}</span>}
                </div>
              </div>
              <div className="pd-actions-row">
                <SaveButton propertyId={p.id} />
                <div className="pd-quick-info">
                {p.bedrooms > 0 && <span>{'\uD83D\uDECF\uFE0F'} {p.bedrooms} Beds</span>}
                {p.bathrooms > 0 && <span>{'\uD83D\uDEBF'} {p.bathrooms} Baths</span>}
                {p.balconies > 0 && <span>{'\uD83C\uDF3F'} {p.balconies} Balcony</span>}
                {p.carpetArea && <span>{'\uD83D\uDCD0'} {p.carpetArea} sq.ft</span>}
                {p.facing && <span>{'\uD83E\uDDED'} {p.facing}</span>}
                {p.sharingType && <span>{'\uD83D\uDECF\uFE0F'} {p.sharingType}</span>}
                {p.foodIncluded && <span>{'\uD83C\uDF7D\uFE0F'} {p.foodIncluded}</span>}
                </div>
              </div>
            </motion.div>

            {/* Key Highlights */}
            {p.highlights && p.highlights.length > 0 && (
              <motion.div className="pd-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <h2 className="pd-card-title">{'\u2728'} Key Highlights</h2>
                <div className="pd-highlights-grid">
                  {p.highlights.map((h, i) => (
                    <div key={i} className="pd-highlight-item"><span className="pd-check">{'\u2713'}</span>{h}</div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Property Info Grid */}
            <motion.div className="pd-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <h2 className="pd-card-title">{'\uD83D\uDCCB'} {p.purpose === 'pg' ? 'PG Details' : p.purpose === 'rent' ? 'Rental Details' : 'Property Information'}</h2>
              <div className="pd-info-grid">
                {infoRows.map((info, i) => (
                  <div key={i} className="pd-info-item">
                    <span className="pd-info-icon">{INFO_ICONS[info.label] || '\uD83D\uDCCC'}</span>
                    <div><span className="pd-info-label">{info.label}</span><span className="pd-info-value">{info.value}</span></div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* About Property */}
            {p.description && (
              <motion.div className="pd-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                <h2 className="pd-card-title">{'\uD83C\uDFE0'} About {p.purpose === 'pg' ? 'PG' : 'Property'}</h2>
                {p.address && <p className="pd-address"><strong>Address:</strong> {p.address}</p>}
                <p className="pd-description">{p.description}</p>
              </motion.div>
            )}

            {/* Furnishing Details */}
            {p.furnishingItems && p.furnishingItems.length > 0 && (
              <motion.div className="pd-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h2 className="pd-card-title">{'\uD83D\uDECB\uFE0F'} Furnishing Details</h2>
                <div className="pd-furnish-grid">
                  {p.furnishingItems.map((item, i) => (
                    <div key={i} className="pd-furnish-item">
                      <span className="pd-furnish-icon">{FURNISH_ICONS[item] || '\uD83D\uDCE6'}</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Amenities */}
            {p.amenities && p.amenities.length > 0 && (
              <motion.div className="pd-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <h2 className="pd-card-title">{'\u2728'} Features & Amenities</h2>
                <div className="pd-amenities-grid">
                  {p.amenities.map((a, i) => (
                    <div key={i} className="pd-amenity-item"><span className="pd-check">{'\u2713'}</span>{a}</div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT COLUMN — Contact Panel */}
          <aside className="pd-sidebar">
            <div className="pd-contact-card">
              {contact && (
                <div className="pd-dealer">
                  {contactPhoto ? (
                    <img className="pd-dealer-img" src={contactPhoto} alt={contactName} />
                  ) : (
                    <div className="pd-dealer-img" aria-hidden="true" />
                  )}
                  <div className="pd-dealer-info">
                    <span className="pd-dealer-label">{contactLabel}</span>
                    <h3 className="pd-dealer-name">{contactName}</h3>
                    {contactCompany ? <p className="pd-dealer-company">{contactCompany}</p> : null}
                  </div>
                </div>
              )}
              <button className="btn-view-phone" onClick={() => setShowPhone(!showPhone)}>
                {showPhone ? `\uD83D\uDCDE ${contactPhone}` : '\uD83D\uDCDE View Phone Number'}
              </button>

              <button
                className="btn-primary full-width"
                style={{ marginTop: 10 }}
                disabled={!ownerUserId}
                onClick={() => ownerUserId && navigate(`/messages?user=${ownerUserId}&property=${p.id}`)}
                title={!ownerUserId ? 'Owner chat unavailable for this listing' : 'Chat with Owner'}
              >
                💬 Chat with Owner
              </button>

              <div className="pd-divider" />

              {enquirySent ? (
                <div className="pd-enquiry-sent">
                  <div className="pd-enquiry-sent-icon">{'\u2705'}</div>
                  <h3>Enquiry Sent!</h3>
                  <p>The {p.purpose === 'pg' ? 'PG owner' : 'dealer'} will contact you soon.</p>
                </div>
              ) : (
                <form className="pd-enquiry-form" onSubmit={handleEnquiry}>
                  <h3 className="pd-enquiry-title">Send Enquiry</h3>
                  <input className="pd-form-input" placeholder="Your Name *" value={enquiry.name} onChange={e => setEnquiry({ ...enquiry, name: e.target.value })} required />
                  <input className="pd-form-input" placeholder="Phone Number *" type="tel" value={enquiry.phone} onChange={e => setEnquiry({ ...enquiry, phone: e.target.value })} required />
                  <div className="pd-radio-group">
                    <span className="pd-radio-label">I am</span>
                    {['Individual', 'Dealer'].map(t => (
                      <label key={t} className={`pd-radio${enquiry.userType === t ? ' active' : ''}`}>
                        <input type="radio" name="userType" value={t} checked={enquiry.userType === t} onChange={e => setEnquiry({ ...enquiry, userType: e.target.value })} /> {t}
                      </label>
                    ))}
                  </div>
                  <div className="pd-radio-group">
                    <span className="pd-radio-label">Purpose</span>
                    {(p.purpose === 'pg' ? ['Stay', 'Visit'] : ['Self Use', 'Investment']).map(t => (
                      <label key={t} className={`pd-radio${enquiry.purpose === t ? ' active' : ''}`}>
                        <input type="radio" name="purpose" value={t} checked={enquiry.purpose === t} onChange={e => setEnquiry({ ...enquiry, purpose: e.target.value })} /> {t}
                      </label>
                    ))}
                  </div>
                  <textarea className="pd-form-textarea" rows={3} placeholder="Message" value={enquiry.message} onChange={e => setEnquiry({ ...enquiry, message: e.target.value })} />
                  <label className="pd-checkbox-label">
                    <input type="checkbox" checked={enquiry.agreed} onChange={e => setEnquiry({ ...enquiry, agreed: e.target.checked })} />
                    <span>I agree to the Terms & Conditions</span>
                  </label>
                  <button type="submit" className="btn-primary full-width pd-submit-btn" disabled={!enquiry.agreed}>{'\uD83D\uDCE7'} Send Email & SMS</button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </main>
      <Footer />

      {/* ══════ LIGHTBOX MODAL ══════ */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => { if (e.target === e.currentTarget) setIsLightboxOpen(false); }}
          >
            {/* Close button */}
            <button className="lightbox-close" onClick={() => setIsLightboxOpen(false)}>&times;</button>

            {/* Image counter */}
            <div className="lightbox-counter">{activeImg + 1} / {images.length}</div>

            {/* Left arrow */}
            <button className="lightbox-arrow lightbox-arrow-left" onClick={goLightboxPrev}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
            </button>

            {/* Main image */}
            <motion.img
              key={activeImg}
              className="lightbox-image"
              src={images[activeImg]}
              alt={`${p.title} - Image ${activeImg + 1}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            />

            {/* Right arrow */}
            <button className="lightbox-arrow lightbox-arrow-right" onClick={goLightboxNext}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
            </button>

            {/* Lightbox thumbnails */}
            <div className="lightbox-thumbs">
              {images.map((img, i) => (
                <button key={i} className={`lightbox-thumb${activeImg === i ? ' active' : ''}`} onClick={() => setActiveImg(i)}>
                  <img src={img} alt={`Thumb ${i + 1}`} />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
