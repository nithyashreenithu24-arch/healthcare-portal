import DoctorTypes "types/doctors";
import AppointmentTypes "types/appointments";
import ManagementTypes "types/management";
import HealthTipTypes "types/healthtips";
import List "mo:core/List";
import DoctorsMixin "mixins/doctors-api";
import AppointmentsMixin "mixins/appointments-api";
import ManagementMixin "mixins/management-api";
import HealthTipsMixin "mixins/healthtips-api";

actor {
  // Doctors state
  let doctors = List.empty<DoctorTypes.Doctor>();
  let nextDoctorIdRef = List.singleton<Nat>(1);

  // Appointments state
  let appointments = List.empty<AppointmentTypes.Appointment>();
  let nextAppointmentIdRef = List.singleton<Nat>(1);

  // Management state
  let clinicInfoRef = List.singleton<?ManagementTypes.ClinicInfo>(?{
    clinicName   = "MediCare Health Clinic";
    address      = "123 Wellness Avenue, Health City, HC 10001";
    contactEmail = "info@medicare-clinic.example.com";
    contactPhone = "+1 (555) 123-4567";
    hours        = "Mon-Fri 08:00-18:00, Sat 09:00-13:00";
  });

  // Health tips state
  let healthTips = List.empty<HealthTipTypes.HealthTip>();
  let nextHealthTipIdRef = List.singleton<Nat>(1);

  // Seed sample data on first deploy
  do {
    // Seed 3 doctors
    doctors.add({
      id           = 1;
      name         = "Dr. Sarah Mitchell";
      specialty    = "Cardiology";
      bio          = "Dr. Mitchell is a board-certified cardiologist with over 15 years of experience in treating heart disease and cardiovascular conditions.";
      availability = [
        { dayOfWeek = "Monday"; startTime = "09:00"; endTime = "17:00" },
        { dayOfWeek = "Wednesday"; startTime = "09:00"; endTime = "17:00" },
        { dayOfWeek = "Friday"; startTime = "09:00"; endTime = "13:00" },
      ];
      contactEmail = "s.mitchell@medicare-clinic.example.com";
      contactPhone = "+1 (555) 201-1001";
    });
    doctors.add({
      id           = 2;
      name         = "Dr. James Okonkwo";
      specialty    = "General Practice";
      bio          = "Dr. Okonkwo is a compassionate family physician dedicated to providing comprehensive primary care for patients of all ages.";
      availability = [
        { dayOfWeek = "Monday"; startTime = "08:00"; endTime = "16:00" },
        { dayOfWeek = "Tuesday"; startTime = "08:00"; endTime = "16:00" },
        { dayOfWeek = "Thursday"; startTime = "08:00"; endTime = "16:00" },
        { dayOfWeek = "Friday"; startTime = "08:00"; endTime = "16:00" },
      ];
      contactEmail = "j.okonkwo@medicare-clinic.example.com";
      contactPhone = "+1 (555) 201-1002";
    });
    doctors.add({
      id           = 3;
      name         = "Dr. Elena Vasquez";
      specialty    = "Pediatrics";
      bio          = "Dr. Vasquez specialises in the health and development of infants, children, and adolescents, bringing warmth and expertise to every visit.";
      availability = [
        { dayOfWeek = "Tuesday"; startTime = "09:00"; endTime = "17:00" },
        { dayOfWeek = "Wednesday"; startTime = "09:00"; endTime = "17:00" },
        { dayOfWeek = "Thursday"; startTime = "09:00"; endTime = "17:00" },
      ];
      contactEmail = "e.vasquez@medicare-clinic.example.com";
      contactPhone = "+1 (555) 201-1003";
    });
    nextDoctorIdRef.put(0, 4);

    // Seed 5 health tips
    healthTips.add({
      id          = 1;
      title       = "Stay Hydrated Every Day";
      description = "Drinking enough water is essential for nearly every bodily function.";
      category    = "Wellness";
      content     = "Adults should aim to drink at least 8 glasses (2 litres) of water per day. Staying hydrated helps regulate body temperature, transport nutrients, flush toxins, and maintain skin health. Carry a reusable water bottle and set reminders if needed.";
    });
    healthTips.add({
      id          = 2;
      title       = "The Importance of Regular Exercise";
      description = "Even moderate physical activity significantly reduces the risk of chronic disease.";
      category    = "Fitness";
      content     = "The World Health Organization recommends at least 150 minutes of moderate-intensity aerobic activity per week. Regular exercise strengthens the heart, boosts mood, improves sleep quality, and helps maintain a healthy weight. Activities like brisk walking, cycling, or swimming are excellent starting points.";
    });
    healthTips.add({
      id          = 3;
      title       = "Heart-Healthy Eating Habits";
      description = "A balanced diet is one of the most powerful tools to protect your heart.";
      category    = "Nutrition";
      content     = "Focus on fruits, vegetables, whole grains, lean proteins, and healthy fats (like those in avocados and olive oil). Limit sodium, added sugars, and saturated fats. The Mediterranean diet is widely recognised as one of the best dietary patterns for cardiovascular health.";
    });
    healthTips.add({
      id          = 4;
      title       = "Prioritise Quality Sleep";
      description = "Sleep is a cornerstone of good health that is often overlooked.";
      category    = "Mental Health";
      content     = "Most adults need 7–9 hours of quality sleep per night. Poor sleep is linked to increased risk of obesity, diabetes, cardiovascular disease, and mental health problems. Establish a consistent sleep schedule, create a dark and cool bedroom environment, and avoid screens at least one hour before bed.";
    });
    healthTips.add({
      id          = 5;
      title       = "Managing Stress Effectively";
      description = "Chronic stress can have serious physical and mental health consequences.";
      category    = "Mental Health";
      content     = "Practise stress-reduction techniques such as mindfulness meditation, deep breathing exercises, yoga, or regular physical activity. Maintain strong social connections, set realistic goals, and do not hesitate to seek professional support if stress feels overwhelming. Even 10 minutes of daily mindfulness can make a measurable difference.";
    });
    nextHealthTipIdRef.put(0, 6);
  };

  // Compose mixins
  include DoctorsMixin(doctors, nextDoctorIdRef);
  include AppointmentsMixin(appointments, nextAppointmentIdRef);
  include ManagementMixin(clinicInfoRef);
  include HealthTipsMixin(healthTips, nextHealthTipIdRef);
};
