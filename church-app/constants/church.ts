// Facts about the parish that the app shows. Taken from stmarystmoses.com.
// Change them here and every screen follows.

export const church = {
  name: 'St. Mary & St. Moses',
  fullName: 'St. Mary & St. Moses Coptic Orthodox Church',
  address: '350 Wheatfield St, North Tonawanda, NY 14120',
  mapsUrl: 'https://maps.google.com/?q=350+Wheatfield+St,+North+Tonawanda,+NY+14120',
  email: 'stmarystmoses@gmail.com',
  website: 'https://www.stmarystmoses.com',
  facebook: 'https://www.facebook.com/smsmcoc',
};

export const youtube = {
  channelId: 'UCY6WGzm3QPR9ijjmOnzohqA',
  // Free feed of the channel's newest videos (no API key).
  feedUrl: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCY6WGzm3QPR9ijjmOnzohqA',
  // YouTube sends this to the live stream when one is on, otherwise to the channel.
  liveUrl: 'https://www.youtube.com/channel/UCY6WGzm3QPR9ijjmOnzohqA/live',
  channelUrl: 'https://www.youtube.com/channel/UCY6WGzm3QPR9ijjmOnzohqA',
};

export const calendar = {
  // The public Google Calendar the website embeds.
  id: 'stmarystmoses@gmail.com',
  icsUrl: 'https://calendar.google.com/calendar/ical/stmarystmoses%40gmail.com/public/basic.ics',
  subscribeUrl: 'webcal://calendar.google.com/calendar/ical/stmarystmoses%40gmail.com/public/basic.ics',
};

export const giving = {
  zelleEmail: 'stmarymoses@yahoo.com',
  zelleName: 'COPTIC CHURCH OF ST MARY AND ST MOSES',
  // The same link as the website's "Give with Zelle" button.
  zelleUrl:
    'https://enroll.zellepay.com/qr-codes?data=ewogICJ0b2tlbiIgOiAic3RtYXJ5bW9zZXNAeWFob28uY29tIiwKICAiYWN0aW9uIiA6ICJwYXltZW50IiwKICAibmFtZSIgOiAiQ09QVElDIENIVVJDSCBPRiBTVCBNQVJZIEFORCBTVCBNT1NFUyIKfQ==',
  paypalUrl:
    'https://www.paypal.com/donate?token=uF11SOIt9_sWb-1IFpJuirRdCKduO6QCbQ6fa8N8jVswP2WW4HoUzr8ElGExkEnAWj2O4zLAA4bkJZOv',
  guidePdfUrl: 'https://www.stmarystmoses.com/s/zelle-giving-guide.pdf',
  memoIdeas: ['Tithe', 'Chapel renovation', 'Offering'],
};

// The regular weekly schedule, from the website. Used for "Next service"
// and as the calendar when the Google Calendar can't be reached.
// day: 0 = Sunday … 6 = Saturday. Times are local, 24-hour.
export type Service = { day: number; hour: number; minute: number; title: string; note: string };

export const weekly: Service[] = [
  { day: 0, hour: 8, minute: 30, title: 'Divine Liturgy', note: 'Followed by lunch and fellowship' },
  { day: 0, hour: 12, minute: 0, title: 'Sunday School', note: 'Pre-school through high school' },
  { day: 3, hour: 6, minute: 0, title: 'Wednesday Liturgy', note: 'Most weeks' },
  { day: 4, hour: 19, minute: 30, title: 'Youth Meeting', note: 'Thursdays' },
  { day: 6, hour: 18, minute: 0, title: 'Hymns', note: 'Saturdays' },
  { day: 6, hour: 19, minute: 0, title: 'Vespers & Tasbeha', note: 'Saturdays' },
];
