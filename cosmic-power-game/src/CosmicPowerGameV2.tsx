import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from 'styled-components';

const symbols = [
  { id: "blue-arrow", color: "cyan", type: "symbol", icon: "⬡" },
  { id: "purple-dragon", color: "purple", type: "creature", icon: "🐉" },
  { id: "fire", color: "orange", type: "element", icon: "🔥" },
  { id: "phoenix", color: "orange", type: "creature", icon: "🦅" },
  { id: "purple-arrow", color: "purple", type: "symbol", icon: "⬢" },
  { id: "gold-dragon", color: "yellow", type: "creature", icon: "🐲" },
  { id: "planet1", color: "blue", type: "planet", icon: "🪐" },
  { id: "lightning", color: "yellow", type: "element", icon: "⚡" },
  { id: "black-hole", color: "purple", type: "space", icon: "⚫" },
  { id: "crystals", color: "pink", type: "item", icon: "💎" },
  { id: "galaxy", color: "blue", type: "space", icon: "🌌" },
];

export default function CosmicPowerGameV2() {
  const [credits, setCredits] = useState(2400);
  const [isSpinning, setIsSpinning] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [powerLevel, setPowerLevel] = useState(65);
  const [reels, setReels] = useState(generateInitialReels());
  const [win, setWin] = useState(0);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  function generateInitialReels() {
    const reelGrid = [];
    for (let row = 0; row < 4; row++) {
      const reelRow = [];
      for (let col = 0; col < 5; col++) {
        const randomIndex = Math.floor(Math.random() * symbols.length);
        reelRow.push(symbols[randomIndex]);
      }
      reelGrid.push(reelRow);
    }
    return reelGrid;
  }

  function showToast(message: string, type: 'success' | 'error' | 'info' = 'info') {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }

  function handleSpin() {
    if (credits < 100) {
      showToast("Not enough credits!", 'error');
      return;
    }

    setIsSpinning(true);
    setCredits(prev => prev - 100);
    setWin(0);

    // Simulate spinning animation
    setTimeout(() => {
      const newReels = generateInitialReels();
      setReels(newReels);
      
      // Calculate random win
      const randomWin = Math.random() > 0.7 ? Math.floor(Math.random() * 500) + 100 : 0;
      
      if (randomWin > 0) {
        setWin(randomWin);
        setCredits(prev => prev + randomWin);
        setPowerLevel(prev => Math.min(100, prev + 5));
        showToast(`You won ${randomWin} credits!`, 'success');
      }
      
      setIsSpinning(false);
    }, 1500);
  }

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (autoPlay && !isSpinning) {
      interval = setInterval(() => {
        handleSpin();
      }, 2000);
    }
    
    return () => clearInterval(interval);
  }, [autoPlay, isSpinning, credits]);

  function toggleAutoPlay() {
    setAutoPlay(prev => !prev);
    showToast(autoPlay ? "Auto-play disabled" : "Auto-play enabled", 'info');
  }

  return (
    <GameContainer>
      {/* Background stars */}
      <StarsContainer>
        {Array.from({ length: 100 }).map((_, i) => (
          <Star
            key={i}
            style={{
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.8 + 0.2,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 5 + 3}s`
            }}
          />
        ))}
      </StarsContainer>

      {/* Notification Toast */}
      {notification && (
        <Toast type={notification.type}>
          {notification.message}
        </Toast>
      )}
      
      {/* Header */}
      <Header>
        <BackButton>
          ←
        </BackButton>
        
        <GameTitle>COSMIC POWER</GameTitle>
        
        <CreditsDisplay>
          <CoinIcon>🪙</CoinIcon>
          <span>{credits.toLocaleString()}</span>
        </CreditsDisplay>
      </Header>
      
      {/* Main Game Area */}
      <MainGameArea>
        <GameContent>
          {/* Left deity */}
          <DeityContainer side="left">
            <DeityCircle color="#FFD700">
              <DeityInner color="#1e3a8a">
                <DeitySymbol>🕉️</DeitySymbol>
              </DeityInner>
            </DeityCircle>
            <Sparkle top="25%" left="-16px" size="32px">✨</Sparkle>
            <Sparkle top="33%" right="-16px" size="40px">✨</Sparkle>
            
            {/* Power meter */}
            <PowerMeter>
              <MeterTitle>MYSTICAL POWER</MeterTitle>
              <MeterBar>
                <MeterFill height={powerLevel} />
              </MeterBar>
              <MeterOrb />
            </PowerMeter>
          </DeityContainer>
          
          {/* Right deity */}
          <DeityContainer side="right">
            <DeityCircle color="#FFD700">
              <DeityInner color="#581c87">
                <DeitySymbol>🕉️</DeitySymbol>
              </DeityInner>
            </DeityCircle>
            <Sparkle top="33%" left="-16px" size="32px">✨</Sparkle>
            <Sparkle top="25%" right="-16px" size="40px">✨</Sparkle>
            
            {/* Void power */}
            <VoidPowerMeter>
              <MeterTitle>VOID POWER</MeterTitle>
              <VoidOrb>🌌</VoidOrb>
              <VoidCounter>0/1</VoidCounter>
            </VoidPowerMeter>
          </DeityContainer>
          
          {/* Game Board */}
          <GameBoard>
            <BoardGradient />
            <OrnateFrameTop>
              <FrameGem />
            </OrnateFrameTop>
            
            {/* Reels */}
            <ReelsGrid>
              {reels.map((row, rowIndex) => (
                row.map((symbol, colIndex) => (
                  <ReelCell 
                    key={`${rowIndex}-${colIndex}`}
                    isSpinning={isSpinning}
                  >
                    <SymbolIcon color={symbol.color} isSpinning={isSpinning}>
                      {symbol.icon}
                    </SymbolIcon>
                  </ReelCell>
                ))
              ))}
            </ReelsGrid>
            
            <OrnateFrameBottom>
              <FrameGem />
            </OrnateFrameBottom>
          </GameBoard>
        </GameContent>
      </MainGameArea>
      
      {/* Controls */}
      <ControlsSection>
        <WinDisplay>
          <div>COIN WIN</div>
          <WinAmount>{win}</WinAmount>
        </WinDisplay>
        
        <ControlButtons>
          <ActionButton 
            onClick={toggleAutoPlay}
            active={autoPlay}
          >
            {autoPlay ? '⏸' : '▶'} AUTO-PLAY
          </ActionButton>
          
          <SpinButton 
            onClick={handleSpin}
            disabled={isSpinning || autoPlay}
          >
            {isSpinning ? '⟳' : '⟳'} SPIN
          </SpinButton>
          
          <ActionButton 
            onClick={() => showToast("Bet information", 'info')}
          >
            ℹ️ BET INFO
          </ActionButton>
        </ControlButtons>
      </ControlsSection>
      
      {/* Fullscreen button */}
      <FullscreenButton onClick={() => showToast("Fullscreen mode", 'info')}>
        ⛶
      </FullscreenButton>
    </GameContainer>
  );
}

// Animations
const twinkle = keyframes`
  0%, 100% { opacity: 0.2; }
  50% { opacity: 1; }
`;

const spinSlow = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
`;

const slideIn = keyframes`
  from { transform: translateY(-100%); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

// Styled Components
const GameContainer = styled.div`
  position: relative;
  min-height: 100vh;
  background: linear-gradient(to bottom, #1e1b4b, #000000);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
`;

const StarsContainer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
`;

const Star = styled.div`
  position: absolute;
  border-radius: 50%;
  background-color: white;
  animation: ${twinkle} infinite ease-in-out;
`;

const Toast = styled.div<{ type: 'success' | 'error' | 'info' }>`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  z-index: 1000;
  animation: ${slideIn} 0.3s ease;
  background: ${props => 
    props.type === 'success' ? '#10b981' :
    props.type === 'error' ? '#ef4444' : '#3b82f6'
  };
`;

const Header = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  z-index: 10;
`;

const BackButton = styled.button`
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: rgba(30, 27, 75, 0.8);
  border: 1px solid rgba(251, 191, 36, 0.5);
  color: #fbbf24;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: scale(1.05);
    background: rgba(30, 27, 75, 0.9);
  }
`;

const GameTitle = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  text-align: center;
  color: #fbbf24;
  font-family: 'Cinzel', serif;
  letter-spacing: 0.1em;
  text-shadow: 0 0 20px rgba(251, 191, 36, 0.5);
`;

const CreditsDisplay = styled.div`
  display: flex;
  align-items: center;
  background: rgba(30, 27, 75, 0.8);
  border: 1px solid rgba(251, 191, 36, 0.5);
  border-radius: 9999px;
  padding: 8px 16px;
  gap: 8px;

  span {
    color: #fbbf24;
    font-weight: bold;
  }
`;

const CoinIcon = styled.span`
  font-size: 20px;
`;

const MainGameArea = styled.div`
  position: relative;
  width: 100%;
  max-width: 1024px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  padding: 0 1rem;
`;

const GameContent = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DeityContainer = styled.div<{ side: 'left' | 'right' }>`
  position: absolute;
  ${props => props.side === 'left' ? 'left: -180px;' : 'right: -180px;'}
  top: 50%;
  transform: translateY(-50%);
  display: none;

  @media (min-width: 768px) {
    display: block;
  }
`;

const DeityCircle = styled.div<{ color: string }>`
  position: relative;
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: ${props => props.color}33;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DeityInner = styled.div<{ color: string }>`
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DeitySymbol = styled.div`
  font-size: 3rem;
`;

const Sparkle = styled.div<{ top: string; left?: string; right?: string; size: string }>`
  position: absolute;
  top: ${props => props.top};
  ${props => props.left && `left: ${props.left};`}
  ${props => props.right && `right: ${props.right};`}
  width: ${props => props.size};
  height: ${props => props.size};
  border-radius: 50%;
  background: rgba(251, 191, 36, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${spinSlow} 8s linear infinite;
  font-size: ${props => parseInt(props.size) / 2}px;
`;

const PowerMeter = styled.div`
  position: absolute;
  left: -32px;
  bottom: -128px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(251, 191, 36, 0.5);
  border-radius: 8px;
  padding: 8px;
  width: 64px;
`;

const VoidPowerMeter = styled(PowerMeter)`
  left: auto;
  right: -32px;
`;

const MeterTitle = styled.div`
  font-size: 10px;
  text-align: center;
  color: #fbbf24;
  margin-bottom: 4px;
`;

const MeterBar = styled.div`
  width: 16px;
  height: 100px;
  background-color: rgba(31, 41, 55, 1);
  border-radius: 9999px;
  display: flex;
  flex-direction: column-reverse;
  margin: 0 auto;
  overflow: hidden;
`;

const MeterFill = styled.div<{ height: number }>`
  width: 100%;
  height: ${props => props.height}%;
  background: linear-gradient(to top, #fbbf24, #adff2f);
  border-radius: 9999px;
  transition: height 0.5s ease;
`;

const MeterOrb = styled.div`
  width: 16px;
  height: 8px;
  background: #fbbf24;
  margin: 4px auto 0;
  border-radius: 9999px;
`;

const VoidOrb = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(30, 27, 75, 0.8);
  border: 1px solid #a855f7;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 8px auto;
  font-size: 24px;
`;

const VoidCounter = styled.div`
  text-align: center;
  color: #fbbf24;
  margin-top: 8px;
`;

const GameBoard = styled.div`
  position: relative;
  border: 8px solid #b45309;
  background: black;
  border-radius: 8px;
  padding: 4px;
  box-shadow: 0 20px 50px rgba(88, 28, 135, 0.3);
`;

const BoardGradient = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(180, 83, 9, 0.2), rgba(180, 83, 9, 0.05));
  pointer-events: none;
`;

const OrnateFrameTop = styled.div`
  position: absolute;
  top: -56px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 40px;
  background: #b45309;
  border-radius: 40px 40px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const OrnateFrameBottom = styled(OrnateFrameTop)`
  top: auto;
  bottom: -56px;
  border-radius: 0 0 40px 40px;
`;

const FrameGem = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #a855f7;
  border: 4px solid #b45309;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #ec4899;
    animation: ${pulse} 2s infinite;
  }
`;

const ReelsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
  background: rgba(30, 27, 75, 0.9);
  padding: 8px;
`;

const ReelCell = styled.div<{ isSpinning: boolean }>`
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  ${props => props.isSpinning && css`
    animation: ${pulse} 0.5s infinite;
  `}
`;

const SymbolIcon = styled.div<{ color: string; isSpinning: boolean }>`
  font-size: 3rem;
  color: ${props => {
    switch(props.color) {
      case 'cyan': return '#06b6d4';
      case 'purple': return '#a855f7';
      case 'orange': return '#f97316';
      case 'yellow': return '#facc15';
      case 'blue': return '#3b82f6';
      case 'pink': return '#ec4899';
      default: return '#ffffff';
    }
  }};
  transform: ${props => props.isSpinning ? 'scale(0.9)' : 'scale(1)'};
  transition: transform 0.2s;
`;

const ControlsSection = styled.div`
  width: 100%;
  max-width: 1024px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 24px;
  z-index: 10;
`;

const WinDisplay = styled.div`
  text-align: center;
  margin-bottom: 8px;
  
  div {
    color: #fbbf24;
    font-size: 14px;
  }
`;

const WinAmount = styled.div`
  color: #facc15;
  font-size: 20px;
  font-weight: bold;
`;

const ControlButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100%;
  padding: 0 16px;
`;

const ActionButton = styled.button<{ active?: boolean }>`
  height: 56px;
  padding: 0 24px;
  border-radius: 9999px;
  font-weight: bold;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid rgba(251, 191, 36, 0.5);
  
  ${props => props.active ? css`
    background: #b45309;
    color: #fef3c7;
    
    &:hover {
      background: #92400e;
    }
  ` : css`
    background: #1e1b4b;
    color: #fbbf24;
    
    &:hover {
      background: #312e81;
    }
  `}
`;

const SpinButton = styled.button`
  height: 64px;
  width: 192px;
  border-radius: 9999px;
  background: #4338ca;
  color: #fbbf24;
  font-weight: bold;
  font-size: 20px;
  border: 2px solid rgba(251, 191, 36, 0.7);
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover:not(:disabled) {
    background: #3730a3;
    transform: scale(1.05);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const FullscreenButton = styled.button`
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(30, 27, 75, 0.7);
  color: #fbbf24;
  border: 1px solid rgba(251, 191, 36, 0.3);
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(30, 27, 75, 0.8);
    transform: scale(1.1);
  }
`;