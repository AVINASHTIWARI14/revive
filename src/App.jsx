import { useEffect, useRef, useState } from "react";

const Icon = ({ name, size = 19 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></>,
    feed: <><path d="M4 5h16M4 12h16M4 19h10"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    camera: <><path d="M14 5l1.5 2H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4.5L10 5z"/><circle cx="12" cy="13" r="3.2"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};


const mealOptions = {
  breakfast: [
    {id:"egg-toast",title:"Egg & wholegrain toast",subtitle:"Protein-rich · Eggetarian",portion:"2 eggs + 2 toast slices",calories:340,protein:21,carbs:31,fat:13,diet:"egg",image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85"},
    {id:"chicken-breakfast-wrap",title:"Chicken breakfast wrap",subtitle:"High-protein · Non-vegetarian",portion:"1 medium wrap",calories:390,protein:29,carbs:38,fat:12,diet:"nonveg",image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85"},
    {id:"oats-fruit",title:"Oats, nuts & fruit bowl",subtitle:"Fiber-rich · Heart-friendly",portion:"1 medium bowl",calories:320,protein:12,carbs:48,fat:9,image:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85"},
    {id:"moong-chilla",title:"Moong dal chilla",subtitle:"Protein-rich · Savoury",portion:"2 medium chillas",calories:280,protein:17,carbs:35,fat:7,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"},
    {id:"idli-sambar",title:"Idli & sambar",subtitle:"Steamed · Balanced",portion:"3 idlis + 1 bowl sambar",calories:310,protein:11,carbs:57,fat:4,image:"https://images.unsplash.com/photo-1589301760014-d929f3979da4?auto=format&fit=crop&w=900&q=85"},
    {id:"veg-poha",title:"Vegetable poha",subtitle:"Light · Vegetable-packed",portion:"1.5 cups",calories:290,protein:7,carbs:48,fat:8,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85"}
  ],
  lunch: [
    {id:"egg-curry-rice",title:"Egg curry & rice",subtitle:"Protein-rich · Eggetarian",portion:"2 eggs + 1 cup rice",calories:440,protein:20,carbs:58,fat:14,diet:"egg",image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85"},
    {id:"chicken-rice-bowl",title:"Chicken & rice bowl",subtitle:"Lean protein · Non-vegetarian",portion:"1 medium bowl",calories:480,protein:34,carbs:55,fat:12,diet:"nonveg",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85"},
    {id:"dal-roti",title:"Dal, roti & seasonal sabzi",subtitle:"Everyday balanced plate",portion:"1 bowl dal + 2 rotis + sabzi",calories:460,protein:19,carbs:68,fat:12,image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85"},
    {id:"rajma-rice",title:"Rajma & brown rice",subtitle:"Plant protein · Fiber",portion:"1 bowl rajma + 1 cup rice",calories:430,protein:17,carbs:72,fat:8,image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85"},
    {id:"millet-thali",title:"Millet roti thali",subtitle:"Whole grains · Seasonal vegetables",portion:"2 rotis + dal + vegetables",calories:440,protein:16,carbs:65,fat:11,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"},
    {id:"grilled-paneer",title:"Paneer & vegetable bowl",subtitle:"Protein-rich vegetarian",portion:"1 large bowl",calories:410,protein:24,carbs:34,fat:18,image:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=85"}
  ],
  dinner: [
    {id:"egg-bhurji-roti",title:"Egg bhurji & roti",subtitle:"Simple · Eggetarian",portion:"2 eggs + 2 rotis",calories:390,protein:22,carbs:39,fat:15,diet:"egg",image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85"},
    {id:"grilled-fish",title:"Grilled fish & vegetables",subtitle:"Lean protein · Non-vegetarian",portion:"1 fish fillet + vegetables",calories:420,protein:35,carbs:24,fat:18,diet:"nonveg",image:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85"},
    {id:"khichdi",title:"Moong dal vegetable khichdi",subtitle:"Comforting · Easy to customise",portion:"1.5 bowls + curd",calories:360,protein:15,carbs:56,fat:8,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"},
    {id:"soup-roti",title:"Vegetable soup & roti",subtitle:"Light · Vegetable-rich",portion:"1 bowl soup + 2 rotis",calories:330,protein:11,carbs:52,fat:7,image:"https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=85"},
    {id:"tofu-bowl",title:"Tofu & sautéed vegetables",subtitle:"Protein-rich · Lower-carb option",portion:"1 large bowl",calories:340,protein:22,carbs:25,fat:16,image:"https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=900&q=85"},
    {id:"curd-rice",title:"Curd rice & vegetable side",subtitle:"Simple · Mild flavour",portion:"1 bowl + vegetables",calories:350,protein:10,carbs:54,fat:9,image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85"}
  ],
  snacks: [
    {id:"boiled-eggs",title:"Boiled eggs",subtitle:"Protein-rich · Eggetarian",portion:"2 eggs",calories:155,protein:13,carbs:1,fat:11,diet:"egg",image:"https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=85"},
    {id:"chicken-tikka",title:"Chicken tikka bites",subtitle:"Protein-rich · Non-vegetarian",portion:"100 g",calories:190,protein:29,carbs:4,fat:6,diet:"nonveg",image:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85"},
    {id:"fruit-nuts",title:"Seasonal fruit & nuts",subtitle:"Fiber · Healthy fats",portion:"1 fruit + 15 g nuts",calories:190,protein:5,carbs:25,fat:10,image:"https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=85"},
    {id:"sprouts",title:"Mixed sprouts chaat",subtitle:"Plant protein · Fresh",portion:"1 medium bowl",calories:160,protein:11,carbs:25,fat:3,image:"https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=900&q=85"},
    {id:"buttermilk",title:"Buttermilk & roasted chana",subtitle:"Refreshing · Protein + fiber",portion:"1 glass + 25 g chana",calories:170,protein:8,carbs:22,fat:5,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"},
    {id:"yogurt-bowl",title:"Plain yogurt & berries",subtitle:"Calcium · Protein",portion:"1 bowl",calories:150,protein:10,carbs:18,fat:4,image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"}
  ]
};

function App({ user: externalUser }) {
  const [demoUser, setDemoUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('revive-demo-user') || 'null'); }
    catch { return null; }
  });
  const user = externalUser || demoUser;
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState("dashboard");
  const [authMode, setAuthMode] = useState("");
  const [feed, setFeed] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [apiStatus, setApiStatus] = useState("checking");
  const [selectedReport, setSelectedReport] = useState("");
  const emptyProfile = { name: user?.name || "", age: "", gender: "", weight: "", height: "", bloodGroup: "", conditions: "", medications: "", allergies: "" };
  const [profile, setProfile] = useState(() => {
    try { return { ...emptyProfile, ...JSON.parse(localStorage.getItem("revive-health-profile") || "{}") }; }
    catch { return emptyProfile; }
  });
  const [profileDraft, setProfileDraft] = useState(profile);
  const [editingProfile, setEditingProfile] = useState(false);
  const dietDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const todayDietDay = (new Date().getDay() + 6) % 7;
  const [selectedDietDay, setSelectedDietDay] = useState(todayDietDay);
  const [dietPreference, setDietPreference] = useState("veg");
  const [mealModes, setMealModes] = useState({});
  const [ingredientDrafts, setIngredientDrafts] = useState({});
  const [ingredientSearches, setIngredientSearches] = useState({});
  const setMealMode = (key, mode) => setMealModes(current => ({ ...current, [key]: mode }));
  const [customMealDrafts, setCustomMealDrafts] = useState({});
  const [weeklyDiet, setWeeklyDiet] = useState(() => {
    try { return JSON.parse(localStorage.getItem("revive-weekly-diet") || "{}"); }
    catch { return {}; }
  });
  const selectedDayMeals = weeklyDiet[selectedDietDay] || {};
  const mealKeys = ["breakfast","lunch","dinner","snacks"];
  const dailyCalories = mealKeys.reduce((sum,key)=>sum+(Number(selectedDayMeals[key]?.calories)||0),0);
  const dailyProtein = mealKeys.reduce((sum,key)=>sum+(Number(selectedDayMeals[key]?.protein)||0),0);
  const mealsSelected = mealKeys.filter(key=>!!selectedDayMeals[key]?.id).length;
  const profileWeight = Number(profile.weight);
  const profileHeight = Number(profile.height);
  const profileAge = Number(profile.age);
  const validProfileForTargets = profileWeight>0 && profileHeight>0 && profileAge>0 && profileAge<=120 && ["Male","Female"].includes(profile.gender);
  const bmrEstimate = validProfileForTargets
    ? (10*profileWeight + 6.25*profileHeight - 5*profileAge + (profile.gender==="Male" ? 5 : -161))
    : null;
  const maintenanceCalories = bmrEstimate ? Math.round(bmrEstimate*1.2) : null;
  const proteinTarget = profileWeight>0 ? Math.ceil(profileWeight*(profileAge>=65 ? 1 : 0.8)) : null;
  const calorieStatus = maintenanceCalories && dailyCalories>0
    ? (dailyCalories>=maintenanceCalories*0.95 && dailyCalories<=maintenanceCalories*1.05 ? "good" : "low")
    : "unknown";
  const calorieValueStatus = maintenanceCalories && dailyCalories>maintenanceCalories*1.05 ? "high" : calorieStatus;
  const proteinStatus = proteinTarget && dailyProtein>0 ? (dailyProtein>=proteinTarget ? "good" : "low") : "unknown";
  const updateDietMeal = (meal, field, value) => {
    setWeeklyDiet(current => {
      const day = current[selectedDietDay] || {};
      const previous = day[meal];
      const nextMeal = field === "selection"
        ? value
        : { ...(typeof previous === "string" ? { description: previous } : (previous || {})), [field]: value };
      return { ...current, [selectedDietDay]: { ...day, [meal]: nextMeal } };
    });
  };
  useEffect(() => {
    try { localStorage.setItem("revive-weekly-diet", JSON.stringify(weeklyDiet)); } catch {}
  }, [weeklyDiet]);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [cameraStream, setCameraStream] = useState(null);
  const videoRef = useRef(null);
  const avatarMenuRef = useRef(null);
  useEffect(() => {
    if (!avatarMenuOpen) return;
    const handleOutsideClick = (event) => {
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(event.target)) {
        setAvatarMenuOpen(false);
        setPhotoError("");
      }
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, [avatarMenuOpen]);
  useEffect(() => {
    if (videoRef.current && cameraStream) videoRef.current.srcObject = cameraStream;
    return () => cameraStream?.getTracks().forEach(track => track.stop());
  }, [cameraStream]);
  const startCamera = async () => {
    setPhotoError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setPhotoError("Camera access needs HTTPS or localhost. Open REVIVE on localhost or a secure connection.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      setCameraStream(stream);
    } catch (error) {
      setPhotoError(error.name === "NotAllowedError" ? "Camera permission was blocked. Allow camera access in your browser settings and try again." : error.name === "NotFoundError" ? "No camera was found on this device." : "Could not open the camera. Check that it is connected and not being used by another app.");
    }
  };
  const captureCameraPhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) { setPhotoError("Camera is still starting. Try again in a moment."); return; }
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 1200 / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    const photoDataUrl = canvas.toDataURL("image/jpeg", 0.82);
    try {
      const next = { ...profile, photoDataUrl };
      localStorage.setItem("revive-health-profile", JSON.stringify(next));
      setProfile(next);
      setCameraStream(null);
      setAvatarMenuOpen(false);
      setPhotoError("");
    } catch { setPhotoError("Could not save this photo. Try again with a smaller image."); }
  };
  const closeCamera = () => setCameraStream(null);
  const saveProfilePhoto = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) { setPhotoError("Please choose an image file."); setAvatarMenuOpen(true); return; }
    if (file.size > 2.5 * 1024 * 1024) { setPhotoError("Choose an image smaller than 2.5 MB."); setAvatarMenuOpen(true); return; }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const next = { ...profile, photoDataUrl: reader.result };
        setProfile(next);
        localStorage.setItem("revive-health-profile", JSON.stringify(next));
        setPhotoError("");
        setAvatarMenuOpen(false);
      } catch { setPhotoError("Could not save this image. Try a smaller photo."); setAvatarMenuOpen(true); }
    };
    reader.readAsDataURL(file);
  };
  const removeProfilePhoto = () => {
    const next = { ...profile, photoDataUrl: "" };
    setProfile(next);
    localStorage.setItem("revive-health-profile", JSON.stringify(next));
    setAvatarMenuOpen(false);
    setPhotoError("");
  };
  const bmiValue = Number(profile.weight) / ((Number(profile.height) / 100) ** 2);
  const hasValidBmi = Number(profile.weight) > 0 && Number(profile.height) > 0 && Number.isFinite(bmiValue);
  const bmi = hasValidBmi ? bmiValue.toFixed(1) : "—";
  const bmiCategory = !hasValidBmi ? "Add height & weight" : bmiValue < 18.5 ? "Underweight" : bmiValue < 25 ? "Healthy" : bmiValue < 30 ? "Overweight" : "Obesity";
  const bmiClass = !hasValidBmi ? "missing" : bmiValue < 18.5 ? "underweight" : bmiValue < 25 ? "healthy" : bmiValue < 30 ? "overweight" : "obesity";
  const saveProfile = (event) => {
    event.preventDefault();
    const next = { ...profileDraft };
    setProfile(next);
    localStorage.setItem("revive-health-profile", JSON.stringify(next));
    setEditingProfile(false);
  };

  useEffect(() => {
    Promise.all([
      fetch("/api/feed").then(r => { if (!r.ok) throw new Error("Feed unavailable"); return r.json(); }),
      fetch("/api/dashboard").then(r => { if (!r.ok) throw new Error("Dashboard unavailable"); return r.json(); }),
      fetch("/api/health").then(r => { if (!r.ok) throw new Error("API unavailable"); return r.json(); })
    ]).then(([feedData, dashboardData]) => {
      setFeed(feedData.items || []);
      setMetrics(dashboardData.metrics || []);
      setApiStatus("connected");
    }).catch(() => setApiStatus("offline"));
  }, []);

  if (!user) {
    return (
      <div className="app-shell landing-shell">
        <main className="main-area landing-main">
          <header className="topbar landing-topbar">
            <div className="breadcrumb" aria-hidden="true"></div>
            <div className="topbar-right"><div className="top-brand">REVIVE</div></div>
          </header>
          <section className="landing-hero">
            <div className="landing-orb landing-orb-one"></div><div className="landing-orb landing-orb-two"></div>
            <div className="landing-content">
              <h1>Live well.<br/><em>Age well.</em></h1>
              <p className="landing-description">Designed for the golden years. A thoughtful approach to healthier living, everyday wellbeing, and ageing well.</p>
              <div className="landing-actions">
                <button className="landing-primary" type="button" onClick={() => setAuthMode("signup")}>Get started <Icon name="arrow" size={17}/></button>
                <button className="landing-secondary" type="button" onClick={() => setAuthMode("login")}>Log in</button>
              </div>
            </div>
            <div className="landing-image-panel" aria-hidden="true">
              <img src="/images/landing-image.png" alt="" />
            </div>
          </section>
          {authMode && <div className="landing-auth-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setAuthMode(""); }}>
            <section className="landing-auth-card" role="dialog" aria-modal="true" aria-labelledby="landing-auth-title">
              <button className="landing-auth-close" type="button" onClick={() => setAuthMode("")} aria-label="Close">×</button>
              <h2 id="landing-auth-title">{authMode === "signup" ? "Create your account" : "Welcome back"}</h2>
              <div className="landing-auth-switch" role="group" aria-label="Choose account action">
                <button type="button" className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>Log in</button>
                <button type="button" className={authMode === "signup" ? "active" : ""} onClick={() => setAuthMode("signup")}>Sign up</button>
              </div>
              <form className="landing-auth-form" onSubmit={e => { e.preventDefault(); const form = new FormData(e.currentTarget); const email = String(form.get("email") || "").trim(); const password = String(form.get("password") || ""); const name = String(form.get("name") || "").trim(); if (password !== "12345") { setAuthError("For testing, use the demo password 12345."); return; } const demoAccount = { name: name || email.split("@")[0] || "REVIVE User", email }; localStorage.setItem("revive-demo-user", JSON.stringify(demoAccount)); setDemoUser(demoAccount); setAuthError(""); setAuthMode(""); }}>
                {authMode === "signup" && <label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>}
                <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
                <label>Password<input name="password" type="password" placeholder="Enter your password" autoComplete={authMode === "signup" ? "new-password" : "current-password"} required /></label>
                <button className="landing-auth-submit" type="submit">{authMode === "signup" ? "Create account" : "Log in"} <Icon name="arrow" size={16}/></button>
                {authError && <p className="landing-auth-error" role="alert">{authError}</p>}
                <div className="landing-auth-divider"><span>OR CONTINUE WITH</span></div>
                <button className="landing-google-button" type="button">
                  <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.1c-1.8 1.2-4 1.9-6.8 1.9-5.2 0-9.6-3.5-11.2-8.2H5.9v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.8 27.7a12 12 0 0 1 0-7.4V15H5.9a20 20 0 0 0 0 17.9l6.9-5.2Z"/><path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.9 15l6.9 5.3c1.6-4.7 6-8.2 11.2-8.2Z"/></svg>
                  Continue with Google
                </button>
              </form>
            </section>
          </div>}
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb" aria-hidden="true"></div>
          <div className="topbar-right"><div className="top-brand">REVIVE</div></div>
        </header>

        {activeTab === "dashboard" ? (
<section className="page-content dashboard-content">
<div className="page-heading-row dashboard-greeting"><div><h1>Feeling good<span className="greeting-name">{profile.name?.trim() ? `, ${profile.name.trim()}` : ""}</span>?</h1></div></div>
<section className="profile-overview"><div className="profile-avatar-wrap" ref={avatarMenuRef}><button className="profile-avatar" type="button" onClick={() => { setAvatarMenuOpen(open => !open); setPhotoError(""); }} aria-label="Change profile photo" aria-expanded={avatarMenuOpen}>{profile.photoDataUrl ? <img src={profile.photoDataUrl} alt="Your profile"/> : <Icon name="users" size={25}/>}<span className="avatar-camera"><Icon name="plus" size={15}/></span></button>{avatarMenuOpen && <div className="avatar-menu"><strong>Profile photo</strong>{cameraStream ? <div className="camera-panel"><video ref={videoRef} autoPlay playsInline muted/><div className="camera-actions"><button type="button" onClick={captureCameraPhoto}>Capture photo</button><button type="button" onClick={closeCamera}>Cancel</button></div></div> : <><button type="button" onClick={startCamera}><Icon name="camera" size={17}/> Take a photo</button><label><Icon name="plus" size={17}/> Choose from device<input type="file" accept="image/*" onChange={saveProfilePhoto}/></label>{profile.photoDataUrl && <button type="button" className="remove-photo-button" onClick={removeProfilePhoto}>Remove photo</button>}</>}{photoError && <small>{photoError}</small>}</div>}</div><div className="profile-main"><h2>{profile.name || "Your profile"}{profile.gender && <span className="profile-gender"> ({profile.gender})</span>}</h2><p>{profile.age ? `Age ${profile.age}` : "Age not added"}</p></div><button className="outline-action profile-edit" type="button" onClick={() => { setProfileDraft(profile); setEditingProfile(true); }}>{profile.name || profile.age ? "Edit profile" : "Complete profile"} <Icon name="arrow" size={15}/></button><div className="profile-stats"><div><span>WEIGHT</span><strong>{profile.weight || "—"} <small>kg</small></strong></div><div><span>HEIGHT</span><strong>{profile.height || "—"} <small>cm</small></strong></div><div className="bmi-stat"><span>BMI</span><strong>{bmi}</strong><small className={`bmi-status ${bmiClass}`}>{bmiCategory}</small></div><div><span>BLOOD GROUP</span><strong>{profile.bloodGroup || "—"}</strong></div></div></section>
<section className="diet-section">
  <div className="diet-section-divider"></div>
  <div className="dash-section-heading diet-heading-row"><div><h2>Diet</h2></div><div className="diet-preference-switch" role="group" aria-label="Food preference"><button type="button" className={dietPreference==="veg"?"active veg":"veg"} onClick={()=>setDietPreference("veg")} aria-pressed={dietPreference==="veg"}>Veg</button><button type="button" className={dietPreference==="egg"?"active egg":"egg"} onClick={()=>setDietPreference("egg")} aria-pressed={dietPreference==="egg"}>Eggetarian</button><button type="button" className={dietPreference==="nonveg"?"active nonveg":"nonveg"} onClick={()=>setDietPreference("nonveg")} aria-pressed={dietPreference==="nonveg"}>Non-Veg</button></div></div>
  <div className="week-strip-card">
    <div className="week-strip-heading">This week</div>
    <div className="week-strip-days">
      {Array.from({length:7},(_,index)=>{const today=new Date();const monday=new Date(today);monday.setDate(today.getDate()-((today.getDay()+6)%7));const date=new Date(monday);date.setDate(monday.getDate()+index);return <button type="button" className={`week-strip-day ${selectedDietDay===index?"active":""} ${date.toDateString()===today.toDateString()?"today":""}`} key={index} onClick={()=>setSelectedDietDay(index)} aria-pressed={selectedDietDay===index}><span>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][index]}</span><strong>{date.getDate()}</strong></button>;})}
    </div>
  </div>
  <div className="daily-diet-editor">
    <div className="daily-diet-heading"><div><h3>{dietDays[selectedDietDay]}</h3></div></div>
    <section className="daily-macros">
      <h4>Daily macros</h4>
      <div className="daily-diet-stats-inline">
        <div className={`daily-macro-item ${calorieValueStatus}`}><strong>{dailyCalories.toLocaleString("en-IN")} <small>kcal</small></strong><span>Calories</span>{maintenanceCalories ? <em>Target: ~{maintenanceCalories.toLocaleString("en-IN")} kcal</em> : <em>Add age, gender, height & weight in profile</em>}</div>
        <div className={`daily-macro-item ${proteinStatus}`}><strong>{dailyProtein} <small>g</small></strong><span>Protein</span>{proteinTarget ? <em>Target: {proteinTarget} g</em> : <em>Add weight in profile</em>}</div>
        <div className="daily-macro-item"><strong>{mealsSelected} <small>/ 4</small></strong><span>Meals selected</span></div>
      </div>
      <p className="daily-macros-note">Targets are estimates: maintenance calories use the Mifflin–St Jeor equation with a sedentary activity assumption; protein uses 0.8 g/kg for adults and 1.0 g/kg from age 65. Medical conditions may require an individual target.</p>
    </section>
    <div className="daily-meal-stack">
      {[
        {key:"breakfast",title:"Breakfast",time:"7:00 – 9:00 AM",icon:"☀"},
        {key:"lunch",title:"Lunch",time:"12:30 – 2:00 PM",icon:"◉"},
        {key:"dinner",title:"Dinner",time:"7:00 – 8:30 PM",icon:"☾"},
        {key:"snacks",title:"Snacks & hydration",time:"Between meals",icon:"✦"}
      ].map(meal=>{
        const selected=weeklyDiet[selectedDietDay]?.[meal.key]||{};
        return <section className="meal-choice-section" key={meal.key}>
          <div className="meal-choice-heading"><div><span className="meal-choice-icon">{meal.icon}</span><div><h4>{meal.title}</h4><small>{meal.time}</small></div></div><span className="meal-choice-count">{selected.id?"1 selected":"Choose 1 option"}</span></div>
          {(() => {
            const mode = mealModes[meal.key] || "suggest";
            const allowed = mealOptions[meal.key].filter(option => dietPreference === "veg" ? (!option.diet || option.diet === "veg") : dietPreference === "egg" ? (!option.diet || option.diet === "veg" || option.diet === "egg") : true);
            const query = (ingredientSearches[meal.key] || "").toLowerCase().split(/[,\s]+/).filter(Boolean);
            const ingredientIndex = {"oats-fruit":"oats milk nuts banana apple berries","moong-chilla":"moong dal lentils ginger coriander","idli-sambar":"rice urad dal lentils vegetables","veg-poha":"poha rice peanuts potato onion peas","dal-roti":"dal lentils wheat flour roti vegetables tomato onion","rajma-rice":"rajma kidney beans rice tomato onion","millet-thali":"millet flour dal vegetables","grilled-paneer":"paneer cottage cheese capsicum bell pepper vegetables","khichdi":"moong dal rice vegetables carrot peas","soup-roti":"vegetables tomato carrot roti wheat flour","tofu-bowl":"tofu soy vegetables broccoli carrot","curd-rice":"curd yogurt rice cucumber","fruit-nuts":"fruit apple banana nuts almonds","sprouts":"sprouts moong beans onion tomato lemon","buttermilk":"buttermilk curd yogurt roasted chana chickpeas","yogurt-bowl":"yogurt berries fruit","egg-toast":"egg eggs bread toast","chicken-breakfast-wrap":"chicken tortilla vegetables","egg-curry-rice":"egg eggs rice tomato onion","chicken-rice-bowl":"chicken rice vegetables","egg-bhurji-roti":"egg eggs onion tomato roti","grilled-fish":"fish vegetables lemon","boiled-eggs":"egg eggs","chicken-tikka":"chicken yogurt spices"};
            const matches = allowed.filter(option => !query.length || query.some(word => (option.title + " " + option.subtitle + " " + (ingredientIndex[option.id] || "")).toLowerCase().includes(word)));
            const renderOptions = options => <div className="meal-choice-grid">{options.map(option => <button type="button" key={option.id} className={"meal-option-card " + (selected.id === option.id ? "selected" : "")} style={{backgroundImage:'linear-gradient(180deg,rgba(10,24,15,.05) 5%,rgba(8,23,14,.82) 100%),url("' + option.image + '")'}} onClick={() => updateDietMeal(meal.key,"selection",{...option,completed:selected.completed||false})} aria-pressed={selected.id === option.id}><span className="meal-option-check">{selected.id===option.id?"✓":"＋"}</span><span className="meal-option-copy"><strong>{option.title}</strong><small>{option.subtitle}</small><span className="meal-option-macros">{option.calories} kcal · P {option.protein}g · C {option.carbs}g · F {option.fat}g</span></span></button>)}</div>;
            return <><div className="meal-mode-actions" role="group" aria-label={meal.title + " planning mode"}><button type="button" className={mode==="suggest"?"active suggest":"suggest"} onClick={()=>setMealMode(meal.key,"suggest")}>✦ Suggest Meal</button><button type="button" className={mode==="custom"?"active custom":"custom"} onClick={()=>setMealMode(meal.key,"custom")}>＋ Create Your Own Meal</button><button type="button" className={mode==="ingredients"?"active ingredients":"ingredients"} onClick={()=>setMealMode(meal.key,"ingredients")}>▤ Use Available Ingredients</button></div>
              {mode==="suggest" ? renderOptions(allowed) : mode==="ingredients" ? <div className="ingredient-meal-finder"><label htmlFor={"ingredients-" + meal.key}>What ingredients do you have?</label><textarea id={"ingredients-" + meal.key} value={ingredientDrafts[meal.key]||""} onChange={e=>setIngredientDrafts(v=>({...v,[meal.key]:e.target.value}))} placeholder="e.g. tomato, onion, paneer, spinach, rice"/><button type="button" onClick={()=>setIngredientSearches(v=>({...v,[meal.key]:ingredientDrafts[meal.key]||""}))}>Find matching meal ideas</button>{ingredientSearches[meal.key]!==undefined && <div className="ingredient-results"><strong>Meal ideas based on your ingredients</strong>{matches.length ? renderOptions(matches) : <p>No close match in the current meal list. Try a main ingredient such as oats, dal, rice, paneer, egg or chicken.</p>}</div>}</div> : <form className="custom-meal-form" onSubmit={e=>{e.preventDefault();const draft=customMealDrafts[meal.key]||{};if(!draft.title?.trim())return;updateDietMeal(meal.key,"selection",{id:"custom-"+meal.key,title:draft.title.trim(),subtitle:"Custom meal",portion:draft.portion||"1 serving",calories:Number(draft.calories)||0,protein:Number(draft.protein)||0,carbs:Number(draft.carbs)||0,fat:Number(draft.fat)||0,completed:false});}}><div className="custom-meal-fields"><input aria-label="Meal name" placeholder="Meal name (e.g. homemade dal)" value={customMealDrafts[meal.key]?.title||""} onChange={e=>setCustomMealDrafts(v=>({...v,[meal.key]:{...v[meal.key],title:e.target.value}}))}/><input aria-label="Serving size" placeholder="Serving size" value={customMealDrafts[meal.key]?.portion||""} onChange={e=>setCustomMealDrafts(v=>({...v,[meal.key]:{...v[meal.key],portion:e.target.value}}))}/>{["calories","protein","carbs","fat"].map(field=><input key={field} type="number" min="0" placeholder={field==="calories"?"Calories (kcal)":field[0].toUpperCase()+field.slice(1)+" (g)"} aria-label={field} value={customMealDrafts[meal.key]?.[field]||""} onChange={e=>setCustomMealDrafts(v=>({...v,[meal.key]:{...v[meal.key],[field]:e.target.value}}))}/>)}</div><button type="submit" className="custom-meal-save">Add to {meal.title}</button></form>}
            </>;
          })()}
          {selected.id && <div className="selected-meal-detail"><div><strong>Selected: {selected.title}</strong><span>{selected.portion}</span></div><label><input type="checkbox" checked={!!selected.completed} onChange={e=>updateDietMeal(meal.key,"selection",{...selected,completed:e.target.checked})}/> Mark completed</label><button type="button" onClick={()=>updateDietMeal(meal.key,"selection",{})}>Remove</button></div>}
        </section>

      })}
    </div>
    <p className="diet-planner-disclaimer">Nutrition values are approximate per suggested serving and can vary by recipe, ingredients and portion size. These options are general ideas, not personalised medical diets.</p>
  </div>
</section>
{editingProfile && <div className="profile-modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setEditingProfile(false); }}><form className="profile-modal" onSubmit={saveProfile}><div className="profile-modal-heading"><div><h2>Personal health profile</h2></div><button type="button" className="modal-close" onClick={() => setEditingProfile(false)} aria-label="Close">×</button></div><div className="profile-form-grid"><label>Full name<input value={profileDraft.name} onChange={e => setProfileDraft({...profileDraft,name:e.target.value})} placeholder="Enter full name"/></label><label>Age<input type="number" min="1" max="120" value={profileDraft.age} onChange={e => setProfileDraft({...profileDraft,age:e.target.value})} placeholder="Years"/></label><label>Gender<select value={profileDraft.gender || ""} onChange={e => setProfileDraft({...profileDraft,gender:e.target.value})}><option value="">Select gender</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option><option value="Prefer not to say">Prefer not to say</option></select></label><label>Weight (kg)<input type="number" min="1" step="0.1" value={profileDraft.weight} onChange={e => setProfileDraft({...profileDraft,weight:e.target.value})} placeholder="e.g. 65"/></label><label>Height (cm)<input type="number" min="1" step="0.1" value={profileDraft.height} onChange={e => setProfileDraft({...profileDraft,height:e.target.value})} placeholder="e.g. 165"/></label><label>Blood group<select value={profileDraft.bloodGroup} onChange={e => setProfileDraft({...profileDraft,bloodGroup:e.target.value})}><option value="">Select blood group</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(group => <option key={group}>{group}</option>)}</select></label></div><p className="profile-privacy-note">Your details are saved in this browser on this device. BMI is calculated from height and weight.</p><div className="profile-modal-actions"><button type="button" className="modal-cancel" onClick={() => setEditingProfile(false)}>Cancel</button><button type="submit" className="modal-save">Save profile <Icon name="arrow" size={15}/></button></div></form></div>}
<div className="dash-section-heading"><div><span className="section-eyebrow">01 / REPORTS</span><h2>Your health reports</h2><p>Add lab reports and keep your health records together.</p></div><label className="outline-action upload-label"><Icon name="plus" size={15}/> Add report<input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={e => setSelectedReport(e.target.files?.[0]?.name || "")}/></label></div>
<div className="reports-panel"><div className="report-icon"><Icon name="feed" size={23}/></div><div className="report-copy"><h3>New report? Bring it to REVIVE.</h3><p>Upload a PDF or image. Report extraction, explanations and comparisons will be enabled here.</p>{selectedReport && <span className="selected-file">Selected: {selectedReport}</span>}</div><div className="report-plus"><Icon name="plus" size={24}/></div></div>
<div className="dash-section-heading"><div><span className="section-eyebrow">02 / UNDERSTAND</span><h2>Lifestyle & healthy ageing</h2><p>A holistic view of the everyday factors that shape your wellbeing.</p></div></div>
<div className="feature-grid">
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Current lifestyle</h3><p>Activity, sleep, nutrition, hydration and daily habits.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="heart"/></span><div><h3>Healthy ageing insights</h3><p>Understand modifiable risk factors and areas to focus on.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Longevity insights</h3><p>Evidence-based population insights, not a lifespan countdown.</p></div><span className="coming-soon">COMING SOON</span></article>
</div>

<div className="dash-section-heading"><div><span className="section-eyebrow">04 / TAKE ACTION</span><h2>Your personal action plan</h2><p>Small, practical steps that support healthier everyday routines.</p></div></div>
<div className="action-plan-panel"><div className="action-plan-intro"><span className="feature-icon"><Icon name="clock"/></span><div><h3>Your weekly health goals</h3><p>Activity, sleep, nutrition and preventive-care goals will be organized here.</p></div><span className="coming-soon">COMING SOON</span></div><div className="goal-preview"><span>Movement & mobility</span><span>Balanced nutrition</span><span>Sleep & hydration</span><span>Preventive checkups</span></div></div>
<div className="dash-section-heading"><div><span className="section-eyebrow">05 / TRACK</span><h2>Health trends & progress</h2><p>Follow changes in your health indicators over time.</p></div></div>
<div className="trends-panel"><div className="trend-intro"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Your health timeline</h3><p>Compare measurements and reports over time to understand what is changing.</p></div><span className="coming-soon">COMING SOON</span></div><div className="trend-metrics"><span>WEIGHT <b>—</b></span><span>BLOOD PRESSURE <b>—</b></span><span>BLOOD SUGAR <b>—</b></span><span>CHOLESTEROL <b>—</b></span></div><div className="trend-empty">Your progress charts will appear when data is available.</div></div>
<div className="dash-section-heading"><div><span className="section-eyebrow">06 / EVERYDAY SUPPORT</span><h2>More ways REVIVE can help</h2><p>Additional tools designed around the needs of healthy ageing.</p></div></div>
<div className="feature-grid support-grid">
<article className="feature-card"><span className="feature-icon"><Icon name="clock"/></span><div><h3>Medication reminders</h3><p>Keep track of prescribed medicine schedules.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Preventive checkups</h3><p>Keep screening and follow-up reminders in one place.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="users"/></span><div><h3>Cognitive wellness</h3><p>Explore memory activities and cognitive wellbeing.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Mobility & fall prevention</h3><p>Support balance, strength and safe movement.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="heart"/></span><div><h3>AI health assistant</h3><p>Ask questions about reports, nutrition and healthy habits.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="users"/></span><div><h3>Family & caregiver access</h3><p>Share selected health updates with trusted people.</p></div><span className="coming-soon">COMING SOON</span></article>
</div>
</section>
) : (
          <section className="page-content">
            <div className="eyebrow"><span className="eyebrow-line"></span> KNOWLEDGE & DISCOVERY</div>
            <div className="page-heading-row"><div><h1>Research feed<span className="heading-period">.</span></h1><p className="page-subtitle">A space for evidence, discoveries and updates that support healthier ageing.</p></div><span className="date-chip"><Icon name="feed" size={15}/> {feed.length} updates</span></div>
            <div className="feed-toolbar"><div><strong>Latest updates</strong><p>Research and data stories, all in one place.</p></div><span className="muted-tag">ALL UPDATES</span></div>
            {feed.length === 0 ? <div className="feed-empty"><div className="feed-empty-visual"><div className="empty-orbit orbit-a"></div><div className="empty-orbit orbit-b"></div><div className="empty-spark">✳</div></div><span className="welcome-kicker">A FRESH START</span><h2>Your feed is taking a breath.</h2><p>There are no updates yet. When research, datasets and new insights are added, they’ll find a home here.</p><span className="feed-empty-foot">GOOD THINGS ARE GROWING <span>✳</span></span></div> : <div className="feed-list">{feed.map(item => <article className="feed-item" key={item.id}><span className="feed-category">{item.category}</span><h3>{item.title}</h3><p>{item.body}</p><small>{new Date(item.createdAt).toLocaleDateString()}</small></article>)}</div>}
          </section>
        )}
        {activeTab === "feed" && <footer className="footer"><span>© 2026 REVIVE</span><span>AI-POWERED PREVENTIVE HEALTHCARE FOR SENIORS</span><span>LIVE, YOU DESERVE IT.</span></footer>}
      </main>
      <nav className="bottom-nav" aria-label="Main navigation">
        <div className="bottom-nav-links">
          <button className={activeTab === "dashboard" ? "bottom-nav-item active" : "bottom-nav-item"} onClick={() => setActiveTab("dashboard")}><Icon name="grid" size={21}/><span>Dashboard</span></button>
          <button className={activeTab === "feed" ? "bottom-nav-item active" : "bottom-nav-item"} onClick={() => setActiveTab("feed")}><Icon name="feed" size={21}/><span>Feed</span></button>
        </div>
        <button type="button" className="logout-button nav-logout-button" onClick={() => { localStorage.removeItem("revive-demo-user"); setDemoUser(null); setAuthMode(""); setActiveTab("dashboard"); }}>Log out <span aria-hidden="true">↗</span></button>
      </nav>
    </div>
  );
}

export default App;
