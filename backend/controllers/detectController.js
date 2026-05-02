const axios = require('axios');
const fs = require('fs');
const Detection = require('../models/Detection');

const getDiseaseAdvice = (diseaseName) => {
  const name = (diseaseName || '').toLowerCase();

  if (name.includes('blight')) return {
    causes: ['Fungal pathogen (Phytophthora or Alternaria)', 'High humidity and wet conditions', 'Poor air circulation'],
    prevention: ['Avoid overhead watering', 'Use certified disease-free seeds', 'Apply preventive fungicide spray'],
    treatment: ['Remove and burn infected leaves immediately', 'Apply copper-based fungicide every 7 days', 'Improve field drainage'],
    climateAdvice: 'Blight thrives in cool, wet weather (10–25°C). Ensure good air circulation and avoid leaf wetness.',
    fertilizers: [
      { name: 'Copper Fungicide Spray', buyLink: 'https://www.amazon.in/s?k=copper+fungicide+blight' },
      { name: 'Mancozeb Fungicide', buyLink: 'https://www.amazon.in/s?k=mancozeb+fungicide' }
    ]
  };
  if (name.includes('rust')) return {
    causes: ['Fungal spores spread by wind', 'High humidity above 95%', 'Temperatures between 15–25°C'],
    prevention: ['Plant rust-resistant varieties', 'Avoid dense planting', 'Remove infected plant debris'],
    treatment: ['Apply sulfur-based fungicide', 'Remove heavily infected leaves', 'Use systemic fungicide (Propiconazole)'],
    climateAdvice: 'Rust spreads rapidly in humid, warm conditions. Keep foliage dry and ensure sunlight reaches all parts.',
    fertilizers: [
      { name: 'Sulfur Fungicide', buyLink: 'https://www.amazon.in/s?k=sulfur+fungicide+rust' },
      { name: 'Propiconazole Fungicide', buyLink: 'https://www.amazon.in/s?k=propiconazole+fungicide' }
    ]
  };
  if (name.includes('mosaic') || name.includes('virus')) return {
    causes: ['Viral infection spread by aphids or whiteflies', 'Infected seeds or tools', 'Contact with infected plants'],
    prevention: ['Control aphid and whitefly populations', 'Use virus-free certified seeds', 'Disinfect tools regularly'],
    treatment: ['No cure for viral infections — remove infected plants', 'Control insect vectors with insecticide', 'Avoid working with wet plants'],
    climateAdvice: 'Viruses spread faster in warm, dry conditions that favor insect vectors. Monitor regularly.',
    fertilizers: [
      { name: 'Imidacloprid Insecticide', buyLink: 'https://www.amazon.in/s?k=imidacloprid+insecticide' },
      { name: 'Neem Oil Spray', buyLink: 'https://www.amazon.in/s?k=neem+oil+spray' }
    ]
  };
  if (name.includes('spot')) return {
    causes: ['Fungal or bacterial infection', 'Wet foliage for extended periods', 'Overcrowded planting'],
    prevention: ['Water at soil level, not on leaves', 'Ensure proper plant spacing', 'Apply preventive fungicide'],
    treatment: ['Remove spotted leaves and destroy them', 'Apply chlorothalonil or copper fungicide', 'Avoid wetting foliage'],
    climateAdvice: 'Leaf spots develop in warm, humid weather. Keep leaves dry and improve air circulation.',
    fertilizers: [
      { name: 'Chlorothalonil Fungicide', buyLink: 'https://www.amazon.in/s?k=chlorothalonil+fungicide' },
      { name: 'Copper Oxychloride', buyLink: 'https://www.amazon.in/s?k=copper+oxychloride+fungicide' }
    ]
  };
  if (name.includes('wilt')) return {
    causes: ['Soil-borne fungus (Fusarium or Verticillium)', 'Root damage or waterlogging', 'Infected transplants'],
    prevention: ['Use wilt-resistant varieties', 'Practice crop rotation', 'Avoid overwatering'],
    treatment: ['Remove and destroy wilted plants', 'Drench soil with fungicide (Carbendazim)', 'Improve soil drainage'],
    climateAdvice: 'Wilt is worse in warm soils (25–30°C). Avoid waterlogging and maintain healthy root systems.',
    fertilizers: [
      { name: 'Carbendazim Fungicide', buyLink: 'https://www.amazon.in/s?k=carbendazim+fungicide' },
      { name: 'Trichoderma Bio-fungicide', buyLink: 'https://www.amazon.in/s?k=trichoderma+biofungicide' }
    ]
  };
  return {
    causes: ['Fungal or bacterial pathogen', 'Poor soil nutrition', 'Overwatering or underwatering', 'Pest infestation'],
    prevention: ['Maintain proper plant spacing', 'Avoid overhead watering', 'Use disease-resistant varieties', 'Rotate crops every season'],
    treatment: ['Remove and destroy infected plant parts', 'Apply appropriate fungicide or pesticide', 'Improve drainage and air circulation', 'Consult local agricultural extension officer'],
    climateAdvice: 'Keep plants in well-ventilated areas. Avoid high humidity. Ensure proper sunlight exposure.',
    fertilizers: [
      { name: 'Neem Oil Spray', buyLink: 'https://www.amazon.in/s?k=neem+oil+spray+plants' },
      { name: 'Copper Fungicide', buyLink: 'https://www.amazon.in/s?k=copper+fungicide' },
      { name: 'NPK Fertilizer', buyLink: 'https://www.amazon.in/s?k=npk+fertilizer' }
    ]
  };
};

exports.detectDisease = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'Please upload an image' });

    const imageBase64 = fs.readFileSync(req.file.path, { encoding: 'base64' });
    const imagePath = `/uploads/${req.file.filename}`;
    const apiKey = process.env.PLANT_ID_API_KEY;

    // crop.kindwise.com — correct API for this key
    const response = await axios.post(
      'https://crop.kindwise.com/api/v1/identification',
      {
        images: [`data:image/jpeg;base64,${imageBase64}`],
        similar_images: true
      },
      {
        headers: { 'Api-Key': apiKey, 'Content-Type': 'application/json' },
        timeout: 30000
      }
    );

    const data = response.data;
    console.log('is_plant:', data?.result?.is_plant);
    console.log('crop suggestions:', data?.result?.crop?.suggestions?.slice(0,2));
    console.log('diseases:', data?.result?.disease?.suggestions?.[0]?.name);

    // Reject non-plant images — crop suggestions empty means not a recognizable plant/crop
    const isPlantProb = data.result?.is_plant?.probability ?? 0;
    const cropSuggestions = data.result?.crop?.suggestions || [];

    if (cropSuggestions.length === 0 || isPlantProb < 0.5) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({
        success: false,
        message: '🚫 This does not appear to be a plant or crop image. Please upload a clear photo of a plant leaf, fruit, stem, or flower.'
      });
    }

    const plantName = cropSuggestions[0]?.name || 'Unknown Plant';

    const diseaseSuggestions = data.result?.disease?.suggestions || [];
    const topDisease = diseaseSuggestions[0];
    const topDiseaseName = topDisease?.name || '';
    const topDiseaseProb = topDisease?.probability || 0;

    // Consider healthy if top disease is 'healthy' or probability < 0.1
    const isHealthy = topDiseaseName.toLowerCase() === 'healthy' || topDiseaseProb < 0.1;
    const diseaseName = isHealthy ? 'Healthy' : topDiseaseName;
    const confidence = Math.round((isHealthy ? (1 - topDiseaseProb) : topDiseaseProb) * 100);

    const advice = isHealthy ? {} : getDiseaseAdvice(diseaseName);

    const detection = await Detection.create({
      user: req.user._id,
      imagePath,
      plantName,
      diseaseName,
      confidence,
      isHealthy,
      causes: advice.causes || [],
      prevention: advice.prevention || [],
      treatment: advice.treatment || [],
      climateAdvice: advice.climateAdvice || '',
      fertilizers: advice.fertilizers || [],
      rawApiResponse: data
    });

    res.json({ success: true, detection });

  } catch (err) {
    console.error('Detection error status:', err.response?.status);
    console.error('Detection error data:', JSON.stringify(err.response?.data));
    console.error('Detection error message:', err.message);

    const status = err.response?.status;
    if (status === 401) return res.status(500).json({ success: false, message: 'Invalid API key. Please check your Kindwise API key at https://crop.kindwise.com' });
    if (status === 429) return res.status(500).json({ success: false, message: 'API daily limit reached. Try again tomorrow.' });
    res.status(500).json({ success: false, message: err.message });
  }
};
