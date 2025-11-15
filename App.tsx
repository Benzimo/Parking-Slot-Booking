
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { MapView } from './components/MapView';
import { Sidebar } from './components/Sidebar';
import { ParkingDetailsModal } from './components/ParkingDetailsModal';
import { PARKING_AREAS } from './constants';
import { ParkingArea, ParkingAreaType, ParkingSpot, ParkingSpotStatus } from './types';
import { getParkingAreaInfo } from './services/geminiService';

const App: React.FC = () => {
  const [parkingAreas, setParkingAreas] = useState<ParkingArea[]>(PARKING_AREAS);
  const [selectedArea, setSelectedArea] = useState<ParkingArea | null>(null);
  const [filterType, setFilterType] = useState<ParkingAreaType | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [geminiInfo, setGeminiInfo] = useState<string>('');
  const [isGeminiLoading, setIsGeminiLoading] = useState<boolean>(false);

  const filteredAreas = useMemo(() => {
    return parkingAreas.filter(area => {
      const typeMatch = filterType === 'All' || area.type === filterType;
      const searchMatch = area.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          area.address.toLowerCase().includes(searchTerm.toLowerCase());
      return typeMatch && searchMatch;
    });
  }, [parkingAreas, filterType, searchTerm]);

  useEffect(() => {
    if (selectedArea) {
      const fetchGeminiInfo = async () => {
        setIsGeminiLoading(true);
        setGeminiInfo('');
        try {
          const info = await getParkingAreaInfo(selectedArea.name, selectedArea.type);
          setGeminiInfo(info);
        } catch (error) {
          console.error("Error fetching Gemini info:", error);
          setGeminiInfo("Sorry, we couldn't fetch details for this location at the moment. Please try again later.");
        } finally {
          setIsGeminiLoading(false);
        }
      };
      fetchGeminiInfo();
    }
  }, [selectedArea]);
  
  const handleSelectArea = useCallback((area: ParkingArea) => {
    setSelectedArea(area);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedArea(null);
    setGeminiInfo('');
  }, []);

  const handleUpdateSpot = useCallback((areaId: string, spotId: string, newStatus: ParkingSpotStatus) => {
    setParkingAreas(prevAreas => {
      return prevAreas.map(area => {
        if (area.id === areaId) {
          const newSpots = area.spots.map(spot => {
            if (spot.id === spotId) {
              return { ...spot, status: newStatus };
            }
            return spot;
          });
          return { ...area, spots: newSpots };
        }
        return area;
      });
    });
    // also update the selectedArea if it's the one being modified
    if (selectedArea && selectedArea.id === areaId) {
      setSelectedArea(prevSelected => {
        if (!prevSelected) return null;
        const newSpots = prevSelected.spots.map(spot => spot.id === spotId ? {...spot, status: newStatus} : spot);
        return {...prevSelected, spots: newSpots};
      });
    }
  }, [selectedArea]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col md:flex-row h-[calc(100vh-64px)]">
        <Sidebar
          areas={filteredAreas}
          onSelectArea={handleSelectArea}
          filterType={filterType}
          setFilterType={setFilterType}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        <MapView areas={filteredAreas} onSelectArea={handleSelectArea} selectedArea={selectedArea} />
      </main>
      {selectedArea && (
        <ParkingDetailsModal
          area={selectedArea}
          onClose={handleCloseModal}
          onUpdateSpot={handleUpdateSpot}
          geminiInfo={geminiInfo}
          isGeminiLoading={isGeminiLoading}
        />
      )}
    </div>
  );
};

export default App;
