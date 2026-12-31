import { useState } from 'react';
import { motion } from 'framer-motion';
import { CloudRain, CloudSun, MapPin, Sun } from 'lucide-react';

const CALC_KEYS = [
  { label: 'AC', type: 'fn' },
  { label: '⌫', type: 'fn' },
  { label: '%', type: 'op' },
  { label: '÷', type: 'op' },
  { label: '7' },
  { label: '8' },
  { label: '9' },
  { label: '×', type: 'op' },
  { label: '4' },
  { label: '5' },
  { label: '6' },
  { label: '−', type: 'op' },
  { label: '1' },
  { label: '2' },
  { label: '3' },
  { label: '+', type: 'op' },
  { label: '0' },
  { label: '.' },
  { label: '=', type: 'eq' },
];

const WEATHER_CITIES = [
  {
    city: 'Mumbai',
    temp: '29°C',
    condition: 'Partly Cloudy',
    humidity: '72%',
    wind: '16 km/h',
    feels: '32°C',
    icon: CloudSun,
    iconColor: '#fde047',
  },
  {
    city: 'Pune',
    temp: '24°C',
    condition: 'Clear Sky',
    humidity: '48%',
    wind: '11 km/h',
    feels: '25°C',
    icon: Sun,
    iconColor: '#fbbf24',
  },
  {
    city: 'London',
    temp: '14°C',
    condition: 'Light Rain',
    humidity: '84%',
    wind: '22 km/h',
    feels: '12°C',
    icon: CloudRain,
    iconColor: '#7dd3fc',
  },
];

function evaluateExpression(expr) {
  const tokens = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .match(/(\d+\.?\d*|\.\d+|[+\-*/%])/g);

  if (!tokens || tokens.length === 0) return '0';

  // Safe precedence-aware parser without eval()
  const values = [];
  const ops = [];
  const prec = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2 };

  const applyOp = () => {
    const b = values.pop();
    const a = values.pop();
    const op = ops.pop();
    if (a === undefined || b === undefined) return;
    if (op === '+') values.push(a + b);
    else if (op === '-') values.push(a - b);
    else if (op === '*') values.push(a * b);
    else if (op === '/') values.push(b === 0 ? NaN : a / b);
    else if (op === '%') values.push((a * b) / 100);
  };

  for (let i = 0; i < tokens.length; i += 1) {
    const tok = tokens[i];
    if (!Number.isNaN(Number(tok))) {
      values.push(parseFloat(tok));
    } else if (tok in prec) {
      while (ops.length && prec[ops[ops.length - 1]] >= prec[tok]) {
        applyOp();
      }
      ops.push(tok);
    }
  }

  while (ops.length) applyOp();

  const result = values[0];
  if (result === undefined || Number.isNaN(result) || !Number.isFinite(result)) {
    return 'Error';
  }
  return String(Number(result.toFixed(6)));
}

function InteractiveCalculatorPreview() {
  const [expression, setExpression] = useState('24 × 5');
  const [display, setDisplay] = useState('120');
  const [justEvaluated, setJustEvaluated] = useState(true);

  const handleKeyPress = (key) => {
    const operators = ['+', '−', '×', '÷', '%'];

    if (key === 'AC') {
      setExpression('');
      setDisplay('0');
      setJustEvaluated(false);
      return;
    }

    if (key === '⌫') {
      if (justEvaluated || display === 'Error') {
        setExpression('');
        setDisplay('0');
        setJustEvaluated(false);
        return;
      }
      const next = display.length > 1 ? display.slice(0, -1) : '0';
      setDisplay(next);
      return;
    }

    if (key === '=') {
      const rawTarget = justEvaluated ? expression : `${expression}${display}`;
      const target = rawTarget.trim().replace(/[+−×÷%]$/, '').trim();
      const res = evaluateExpression(target || display);
      setExpression(target || display);
      setDisplay(res);
      setJustEvaluated(true);
      return;
    }

    if (operators.includes(key)) {
      if (display === 'Error') return;
      if (justEvaluated) {
        setExpression(`${display} ${key} `);
        setDisplay('0');
        setJustEvaluated(false);
      } else if (display === '0' && expression && /[+−×÷%]\s$/.test(expression)) {
        setExpression((prev) => prev.replace(/[+−×÷%]\s$/, `${key} `));
      } else {
        setExpression((prev) => `${prev}${display} ${key} `);
        setDisplay('0');
      }
      return;
    }

    if (key === '.') {
      if (justEvaluated || display === 'Error') {
        setExpression('');
        setDisplay('0.');
        setJustEvaluated(false);
        return;
      }
      if (!display.includes('.')) {
        setDisplay((prev) => `${prev}.`);
      }
      return;
    }

    if (justEvaluated || display === 'Error') {
      setExpression('');
      setDisplay(key);
      setJustEvaluated(false);
      return;
    }

    setDisplay((prev) => (prev === '0' ? key : `${prev}${key}`));
  };

  return (
    <motion.div
      className="preview-widget"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      aria-label="Interactive calculator preview"
    >
      <div className="preview-badge-top">
        <span className="preview-badge-dot" />
        Interactive Preview
      </div>

      <div className="calc-display">
        <div className="calc-expr">{expression || ' '}</div>
        <div className="calc-value">{display}</div>
      </div>

      <div className="calc-keypad">
        {CALC_KEYS.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`calc-key ${item.type || ''}`}
            onClick={() => handleKeyPress(item.label)}
            aria-label={`Calculator button ${item.label}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function InteractiveWeatherPreview() {
  const [cityIdx, setCityIdx] = useState(0);
  const current = WEATHER_CITIES[cityIdx];
  const WeatherIcon = current.icon;

  return (
    <motion.div
      className="preview-widget weather-widget"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      aria-label="Interactive weather dashboard preview"
    >
      <div className="preview-badge-top">
        <span className="preview-badge-dot" />
        UI Mockup · Click a city
      </div>

      <div className="weather-city-pills" role="tablist" aria-label="Preview city selector">
        {WEATHER_CITIES.map((item, idx) => (
          <button
            key={item.city}
            type="button"
            role="tab"
            aria-selected={idx === cityIdx}
            className={`weather-city-pill ${idx === cityIdx ? 'active' : ''}`}
            onClick={() => setCityIdx(idx)}
          >
            {item.city}
          </button>
        ))}
      </div>

      <motion.div
        key={current.city}
        className="weather-hero-card"
        initial={{ opacity: 0.3, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <div>
          <div className="weather-city-name">
            <MapPin size={12} />
            <span>{current.city}</span>
          </div>
          <div className="weather-temp">{current.temp}</div>
          <div className="weather-cond">{current.condition}</div>
        </div>

        <motion.div
          className="weather-icon-orb"
          style={{ color: current.iconColor }}
          animate={{ y: [-3, 4, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <WeatherIcon size={32} />
        </motion.div>
      </motion.div>

      <div className="weather-metrics">
        <div className="weather-metric">
          <div className="weather-metric-val">{current.humidity}</div>
          <div className="weather-metric-label">Humidity</div>
        </div>
        <div className="weather-metric">
          <div className="weather-metric-val">{current.wind}</div>
          <div className="weather-metric-label">Wind</div>
        </div>
        <div className="weather-metric">
          <div className="weather-metric-val">{current.feels}</div>
          <div className="weather-metric-label">Feels Like</div>
        </div>
      </div>

      <p className="weather-note">Sample preview data for UI demonstration</p>
    </motion.div>
  );
}

export default function ProjectPreview({ type }) {
  if (type === 'calculator') return <InteractiveCalculatorPreview />;
  return <InteractiveWeatherPreview />;
}
