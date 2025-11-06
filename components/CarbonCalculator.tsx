import React, { useState } from 'react';
import type { CarbonFootprintInput, CarbonFootprintResult } from '../types';
import { calculateCarbonFootprint } from '../services/geminiService';
import DonutChart from './DonutChart';
import {
  CarIcon, PlaneIcon, BusIcon, BulbIcon, FireIcon, LeafDietIcon, TrashIcon,
  VeganIcon, VeggieIcon, FishIcon, MeatIcon, HeavyMeatIcon, PetrolIcon, DieselIcon,
  HybridIcon, ElectricIcon, GridIcon, RenewableIcon, SolarIcon, GasIcon, OilIcon,
  HeatPumpIcon, ReduceIcon, RecycleIcon, BulbOutlineIcon
} from './icons/CalculatorIcons';

const StepProgressBar: React.FC<{ currentStep: number; totalSteps: number }> = ({ currentStep, totalSteps }) => {
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
  const steps = [
    { name: 'Transportation', icon: <CarIcon /> },
    { name: 'Household', icon: <BulbIcon /> },
    { name: 'Diet & Waste', icon: <LeafDietIcon /> },
  ];

  return (
    <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
            {steps.map((step, index) => (
                <div key={index} className={`flex flex-col items-center text-center ${index + 1 <= currentStep ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-500'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${index + 1 <= currentStep ? 'bg-green-100 dark:bg-green-900/50 border-green-600 dark:border-green-400' : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600'}`}>
                        {step.icon}
                    </div>
                    <p className="text-xs mt-1 font-semibold">{step.name}</p>
                </div>
            ))}
        </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};


const OptionCard: React.FC<{
    name: string;
    value: string;
    label: string;
    icon: React.ReactNode;
    selectedValue: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ name, value, label, icon, selectedValue, onChange }) => (
    <label className="cursor-pointer">
        <input
            type="radio"
            name={name}
            value={value}
            checked={selectedValue === value}
            onChange={onChange}
            className="sr-only peer"
        />
        <div className="p-3 text-center bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-600 peer-checked:border-green-500 peer-checked:ring-2 peer-checked:ring-green-500/50 peer-checked:text-green-600 dark:peer-checked:text-green-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200">
            <div className="w-8 h-8 mx-auto mb-1">{icon}</div>
            <p className="text-xs font-semibold">{label}</p>
        </div>
    </label>
);


const CarbonCalculator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CarbonFootprintInput>({
    transportation: { carDistance: 50, carFuelType: 'petrol', publicTransportDistance: 20, flightsShort: 0, flightsLong: 0 },
    household: { electricityKwh: 200, electricitySource: 'grid-default', heatingSource: 'natural-gas' },
    diet: 'average', waste: 5,
  });
  const [result, setResult] = useState<CarbonFootprintResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleSimpleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === 'diet' ? value : Number(value) }));
  };

  const handleNestedChange = (section: 'transportation' | 'household', e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [section]: { ...prev[section], [name]: (e.target.type === 'range' || e.target.type === 'number') ? Number(value) : value }}));
  };

  const nextStep = () => step < 3 && setStep(step + 1);
  const prevStep = () => step > 1 && setStep(step - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
        nextStep();
        return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await calculateCarbonFootprint(formData);
      if (response) setResult(response);
      else setError('Failed to calculate footprint. The AI service may be unavailable. Please try again later.');
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const chartData = result?.breakdown ? [
    { label: 'Transportation', value: result.breakdown.transportation, color: '#10B981' },
    { label: 'Household', value: result.breakdown.household, color: '#3B82F6' },
    { label: 'Diet & Waste', value: result.breakdown.diet_waste, color: '#F59E0B' },
  ] : [];

  const suggestionIcons = [<ReduceIcon />, <RecycleIcon />, <BulbOutlineIcon />];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8 max-w-4xl mx-auto transition-colors duration-300">
      <h2 className="text-3xl font-bold text-green-800 dark:text-green-300 mb-2 text-center">Your Carbon Footprint</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-8">Answer a few questions for a personalized estimate of your annual impact.</p>

      {!result && !isLoading && (
        <form onSubmit={handleSubmit} className="animate-fade-in">
            <StepProgressBar currentStep={step} totalSteps={3} />
            <div className="space-y-8">
                {step === 1 && (
                    <fieldset className="space-y-6 animate-fade-in">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-green-600"><CarIcon /></div>
                            <h3 className="text-xl font-semibold text-green-700 dark:text-green-300">Transportation</h3>
                        </div>
                        <div>
                            <label htmlFor="carDistance" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Weekly travel by car (km)</label>
                            <input type="range" id="carDistance" name="carDistance" min="0" max="500" value={formData.transportation.carDistance} onChange={(e) => handleNestedChange('transportation', e)} className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-green-600" />
                            <span className="text-sm text-green-700 dark:text-green-400 font-semibold">{formData.transportation.carDistance} km</span>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Car Fuel Type</label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <OptionCard name="carFuelType" value="petrol" label="Petrol" icon={<PetrolIcon />} selectedValue={formData.transportation.carFuelType} onChange={(e) => handleNestedChange('transportation', e)} />
                                <OptionCard name="carFuelType" value="diesel" label="Diesel" icon={<DieselIcon />} selectedValue={formData.transportation.carFuelType} onChange={(e) => handleNestedChange('transportation', e)} />
                                <OptionCard name="carFuelType" value="hybrid" label="Hybrid" icon={<HybridIcon />} selectedValue={formData.transportation.carFuelType} onChange={(e) => handleNestedChange('transportation', e)} />
                                <OptionCard name="carFuelType" value="electric" label="Electric" icon={<ElectricIcon />} selectedValue={formData.transportation.carFuelType} onChange={(e) => handleNestedChange('transportation', e)} />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="publicTransportDistance" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Weekly public transport (km)</label>
                            <input type="range" id="publicTransportDistance" name="publicTransportDistance" min="0" max="500" value={formData.transportation.publicTransportDistance} onChange={(e) => handleNestedChange('transportation', e)} className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-green-600" />
                            <span className="text-sm text-green-700 dark:text-green-400 font-semibold">{formData.transportation.publicTransportDistance} km</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="flightsShort" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Short flights yearly (&lt;3 hrs)</label>
                                <input type="number" id="flightsShort" name="flightsShort" min="0" value={formData.transportation.flightsShort} onChange={(e) => handleNestedChange('transportation', e)} className="mt-1 block w-full pl-3 pr-2 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md" />
                            </div>
                            <div>
                                <label htmlFor="flightsLong" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Long flights yearly (&gt;3 hrs)</label>
                                <input type="number" id="flightsLong" name="flightsLong" min="0" value={formData.transportation.flightsLong} onChange={(e) => handleNestedChange('transportation', e)} className="mt-1 block w-full pl-3 pr-2 py-2 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md" />
                            </div>
                        </div>
                    </fieldset>
                )}
                {step === 2 && (
                    <fieldset className="space-y-6 animate-fade-in">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-blue-600"><BulbIcon /></div>
                            <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-300">Household Energy</h3>
                        </div>
                        <div>
                            <label htmlFor="electricityKwh" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Monthly electricity (kWh)</label>
                            <input type="range" id="electricityKwh" name="electricityKwh" min="0" max="1000" value={formData.household.electricityKwh} onChange={(e) => handleNestedChange('household', e)} className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                            <span className="text-sm text-blue-700 dark:text-blue-400 font-semibold">{formData.household.electricityKwh} kWh</span>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Electricity Source</label>
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <OptionCard name="electricitySource" value="grid-default" label="Grid" icon={<GridIcon />} selectedValue={formData.household.electricitySource} onChange={(e) => handleNestedChange('household', e)} />
                                <OptionCard name="electricitySource" value="grid-renewable" label="Renewable Tariff" icon={<RenewableIcon />} selectedValue={formData.household.electricitySource} onChange={(e) => handleNestedChange('household', e)} />
                                <OptionCard name="electricitySource" value="solar-panels" label="Solar Panels" icon={<SolarIcon />} selectedValue={formData.household.electricitySource} onChange={(e) => handleNestedChange('household', e)} />
                            </div>
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Home Heating Source</label>
                             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <OptionCard name="heatingSource" value="natural-gas" label="Natural Gas" icon={<GasIcon />} selectedValue={formData.household.heatingSource} onChange={(e) => handleNestedChange('household', e)} />
                                <OptionCard name="heatingSource" value="heating-oil" label="Heating Oil" icon={<OilIcon />} selectedValue={formData.household.heatingSource} onChange={(e) => handleNestedChange('household', e)} />
                                <OptionCard name="heatingSource" value="electric" label="Electric" icon={<ElectricIcon />} selectedValue={formData.household.heatingSource} onChange={(e) => handleNestedChange('household', e)} />
                                <OptionCard name="heatingSource" value="heat-pump" label="Heat Pump" icon={<HeatPumpIcon />} selectedValue={formData.household.heatingSource} onChange={(e) => handleNestedChange('household', e)} />
                            </div>
                        </div>
                    </fieldset>
                )}
                {step === 3 && (
                     <fieldset className="space-y-6 animate-fade-in">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-yellow-600"><LeafDietIcon /></div>
                            <h3 className="text-xl font-semibold text-yellow-700 dark:text-yellow-400">Diet & Waste</h3>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Primary Diet</label>
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                                <OptionCard name="diet" value="vegan" label="Vegan" icon={<VeganIcon />} selectedValue={formData.diet} onChange={handleSimpleChange} />
                                <OptionCard name="diet" value="vegetarian" label="Vegetarian" icon={<VeggieIcon />} selectedValue={formData.diet} onChange={handleSimpleChange} />
                                <OptionCard name="diet" value="pescatarian" label="Pescatarian" icon={<FishIcon />} selectedValue={formData.diet} onChange={handleSimpleChange} />
                                <OptionCard name="diet" value="average" label="Average" icon={<MeatIcon />} selectedValue={formData.diet} onChange={handleSimpleChange} />
                                <OptionCard name="diet" value="meat-heavy" label="Meat-heavy" icon={<HeavyMeatIcon />} selectedValue={formData.diet} onChange={handleSimpleChange} />
                            </div>
                        </div>
                        <div>
                           <label htmlFor="waste" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Weekly non-recyclable waste (kg)</label>
                           <input type="range" id="waste" name="waste" min="0" max="20" value={formData.waste} onChange={handleSimpleChange} className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-yellow-600" />
                           <span className="text-sm text-yellow-700 dark:text-yellow-400 font-semibold">{formData.waste} kg</span>
                       </div>
                    </fieldset>
                )}
                <div className="flex justify-between items-center pt-6 border-t dark:border-gray-700">
                    <button type="button" onClick={prevStep} disabled={step === 1} className="py-2 px-6 font-semibold rounded-full text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">Back</button>
                    <button type="submit" disabled={isLoading} className="py-2 px-6 font-semibold rounded-full text-white bg-green-600 hover:bg-green-700 disabled:bg-green-300 transition-colors">
                        {isLoading ? 'Calculating...' : step < 3 ? 'Next Step' : 'Calculate My Footprint'}
                    </button>
                </div>
            </div>
        </form>
      )}

      {isLoading && (
         <div className="text-center py-10">
            <div role="status">
                <svg aria-hidden="true" className="inline w-10 h-10 text-gray-200 dark:text-gray-700 animate-spin fill-green-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0492C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
                <span className="sr-only">Loading...</span>
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">AI is analyzing your data...</p>
         </div>
      )}

      {error && <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 dark:text-red-400 p-4 rounded-lg">{error}</div>}

      {result && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-300">Your Estimated Footprint</h3>
              <p className="text-5xl font-bold text-green-600 dark:text-green-400 my-2 animate-pop-in">{result.footprint.toFixed(1)}</p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">metric tons of CO2e / year</p>
              <p className="bg-green-50 dark:bg-gray-700/50 p-4 rounded-lg text-gray-700 dark:text-gray-300 text-left">{result.assessment}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 text-center mb-4">Footprint Breakdown</h3>
              <DonutChart data={chartData} />
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t dark:border-gray-700">
            <h4 className="text-xl font-semibold text-green-800 dark:text-green-300 mt-6 mb-4 text-center">Personalized Suggestions</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              {result.suggestions.map((suggestion, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-green-600 dark:text-green-400 bg-green-100 dark:bg-gray-800 rounded-full">
                    {suggestionIcons[index % suggestionIcons.length]}
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200">{suggestion.title}</h5>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{suggestion.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <button onClick={() => {setResult(null); setStep(1);}} className="mt-8 py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-full text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              Calculate Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarbonCalculator;
