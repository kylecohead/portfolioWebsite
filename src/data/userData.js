// userData.js - Manages user-specific profile data

// Default profile data for different users
const DEFAULT_PROFILES = {
  'author': {
    name: 'Kyle Cohead',
    profileImage: '/profile-photo.jpg',
    interests: "I'm passionate about learning, fitness, and cooking, to name a few. I enjoy solving complex problems, coding, and being creative. I also make an effort to push my body physically, whether it being on a bike, a trail, or in the pool. As a result of this, I've become quite conscious about what I put into my body, which is what sparked my interest in cooking.",
    plans: "After graduation, I plan to travel, both to explore the world and to make connections for my career going forward. I'm particularly interested in doing a brief stint of work at a ski resort in Colorado or California. I am undecided about when to do my masters, but it will be before I start working, or while I'm working. I hope to work for a US or UK based company, and first choice would be one that allows me to work from South Africa."
  },
  'user1': {
    name: 'Demo User 1',
    profileImage: '/chef.png',
    interests: 'Animals, sport, and cooking',
    plans: 'Go travelling to taste the foods around the world!'
  },
  'user2': {
    name: 'Demo User 2',
    profileImage: '/artist.png',
    interests: 'Pottery, music, and dance.',
    plans: 'Open an arts and crafts store.'
  }
};

// In-memory storage for user profiles (simulates database)
let userProfiles = { ...DEFAULT_PROFILES };

// Get profile data for a specific user
export const getUserProfile = (username) => {
  // If no username provided, return author's profile (for when no one is logged in)
  if (!username) {
    return userProfiles['author'];
  }
  
  // Return user's profile or create default if doesn't exist
  if (!userProfiles[username]) {
    userProfiles[username] = {
      name: username,
      profileImage: '/profile-photo.jpg',
      interests: 'Welcome to the platform! Tell us about your interests.',
      plans: 'Share your future plans and goals here.'
    };
  }
  
  return userProfiles[username];
};

// Update profile data for a specific user
export const updateUserProfile = (username, profileData) => {
  if (!username) return null;
  
  userProfiles[username] = {
    ...userProfiles[username],
    ...profileData
  };
  
  return userProfiles[username];
};

// Get all users (for admin purposes if needed)
export const getAllUsers = () => {
  return Object.keys(userProfiles);
};
