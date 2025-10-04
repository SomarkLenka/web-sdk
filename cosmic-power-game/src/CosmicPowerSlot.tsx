import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';

// --- TYPE DEFINITIONS ---
type SymbolId = 'starseer' | 'dragon' | 'phoenix' | 'sorceress' | 'guardian' | 'planet1' | 'planet2' | 'rune' | 'crystal' | 'blackhole';

// --- ASSET CONFIGURATION ---
const SYMBOLS: Record<SymbolId, string> = {
  starseer: '/assets/symbols/starseer.png',
  dragon: '/assets/symbols/dragon.png',
  phoenix: '/assets/symbols/phoenix.png',
  sorceress: '/assets/symbols/sorceress.png',
  guardian: '/assets/symbols/guardian.png',
  planet1: '/assets/symbols/planet1.png',
  planet2: '/assets/symbols/planet2.png',
  rune: '/assets/symbols/rune.png',
  crystal: '/assets/symbols/crystal.png',
  blackhole: '/assets/symbols/blackhole.png',
};

// For demo, we'll use emojis instead of image files
const SYMBOL_EMOJIS: Record<SymbolId, string> = {
  starseer: '⭐',
  dragon: '🐉',
  phoenix: '🦅',
  sorceress: '🧙‍♀️',
  guardian: '🛡️',
  planet1: '🪐',
  planet2: '🌍',
  rune: '🔮',
  crystal: '💎',
  blackhole: '🌌',
};

const ALL_SYMBOLS = Object.keys(SYMBOL_EMOJIS) as SymbolId[];

// --- HELPER FUNCTIONS ---
const getRandomSymbol = (): SymbolId => {
  return ALL_SYMBOLS[Math.floor(Math.random() * ALL_SYMBOLS.length)];
};

const generateInitialReels = (): SymbolId[][] => {
  return Array(5).fill(null).map(() =>
    Array(3).fill(null).map(() => getRandomSymbol())
  );
};

// --- REACT COMPONENT ---
export const CosmicPowerSlot = () => {
  const [reels, setReels] = useState<SymbolId[][]>(generateInitialReels());
  const [isSpinning, setIsSpinning] = useState(false);
  const [balance, setBalance] = useState(2400.00);
  const [win, setWin] = useState(0.00);
  const [betAmount, setBetAmount] = useState(10.00);
  const [mysticalCharge, setMysticalCharge] = useState(30);
  const [voidPower, setVoidPower] = useState(0);

  const handleSpin = () => {
    if (isSpinning || balance < betAmount) return;

    setIsSpinning(true);
    setBalance(prev => prev - betAmount);
    setWin(0);

    // Simulate spin animation
    const spinInterval = setInterval(() => {
      setReels(generateInitialReels());
    }, 100);

    // Stop spinning after 2 seconds
    setTimeout(() => {
      clearInterval(spinInterval);
      const finalReels = generateInitialReels();
      setReels(finalReels);
      setIsSpinning(false);
      
      // Simple win logic - check for matches in middle row
      const middleRow = finalReels.map(reel => reel[1]);
      const matches = middleRow.filter(s => s === middleRow[0]).length;
      
      if (matches >= 3) {
        const winAmount = betAmount * matches * 2;
        setWin(winAmount);
        setBalance(prev => prev + winAmount);
        
        // Update mystical charge
        setMysticalCharge(prev => Math.min(100, prev + matches * 10));
      }
      
      // Random void power increase
      if (Math.random() > 0.7) {
        setVoidPower(prev => Math.min(4, prev + 1));
      }
    }, 2000);
  };

  const handleBetChange = (delta: number) => {
    if (!isSpinning) {
      setBetAmount(prev => Math.max(1, Math.min(100, prev + delta)));
    }
  };

  return (
    <GameContainer>
      <GameWrapper>
        <Header>
          <BackButton>←</BackButton>
          <GameTitle>COSMIC POWER</GameTitle>
          <BalanceDisplay>
            <CoinIcon>🪙</CoinIcon>
            <BalanceAmount>${balance.toFixed(2)}</BalanceAmount>
          </BalanceDisplay>
        </Header>

        <GameContent>
          <SidePanel side="left">
            <MeterTitle>MYSTICAL CHARGE</MeterTitle>
            <MeterContainer>
              <MeterFill progress={mysticalCharge} />
            </MeterContainer>
            <MeterValue>{mysticalCharge}%</MeterValue>
          </SidePanel>

          <ReelsContainer>
            <ReelsFrame>
              {reels.map((reel, reelIndex) => (
                <Reel key={reelIndex}>
                  {reel.map((symbol, symbolIndex) => (
                    <Symbol key={symbolIndex} isSpinning={isSpinning}>
                      <SymbolEmoji>{SYMBOL_EMOJIS[symbol]}</SymbolEmoji>
                    </Symbol>
                  ))}
                </Reel>
              ))}
            </ReelsFrame>
            
            {win > 0 && (
              <WinAnimation>
                WIN! ${win.toFixed(2)}
              </WinAnimation>
            )}
          </ReelsContainer>

          <SidePanel side="right">
            <MeterTitle>VOID POWER</MeterTitle>
            <VoidOrbs>
              {[0, 1, 2, 3].map(i => (
                <VoidOrb key={i} active={i < voidPower}>
                  ✦
                </VoidOrb>
              ))}
            </VoidOrbs>
            <MeterValue>{voidPower}/4</MeterValue>
          </SidePanel>
        </GameContent>

        <Footer>
          <ControlPanel>
            <ActionButton>AUTO-PLAY</ActionButton>
            <BetControls>
              <BetButton onClick={() => handleBetChange(-1)}>-</BetButton>
              <BetDisplay>BET: ${betAmount.toFixed(2)}</BetDisplay>
              <BetButton onClick={() => handleBetChange(1)}>+</BetButton>
            </BetControls>
            <SpinButton onClick={handleSpin} disabled={isSpinning || balance < betAmount}>
              {isSpinning ? 'SPINNING...' : 'SPIN'}
            </SpinButton>
            <ActionButton>BET INFO</ActionButton>
          </ControlPanel>
        </Footer>
      </GameWrapper>
    </GameContainer>
  );
};

// --- STYLED COMPONENTS ---
const spinAnimation = keyframes`
  0% { transform: rotateX(0deg); }
  100% { transform: rotateX(360deg); }
`;

const winPulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 0; }
  50% { transform: scale(1.5); opacity: 1; }
`;

const GameContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: radial-gradient(ellipse at center, #2a0845 0%, #0a0a1a 100%);
`;

const GameWrapper = styled.div`
  width: 1200px;
  height: 700px;
  background: linear-gradient(135deg, rgba(42, 8, 69, 0.9), rgba(10, 10, 26, 0.9));
  border: 3px solid #6b46c1;
  border-radius: 20px;
  box-shadow: 0 0 50px rgba(107, 70, 193, 0.5);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  background: linear-gradient(90deg, rgba(107, 70, 193, 0.2), rgba(42, 8, 69, 0.2));
  border-bottom: 2px solid rgba(107, 70, 193, 0.3);
`;

const BackButton = styled.button`
  background: none;
  border: 2px solid #6b46c1;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s;

  &:hover {
    background: rgba(107, 70, 193, 0.2);
    transform: scale(1.1);
  }
`;

const GameTitle = styled.h1`
  font-size: 36px;
  font-weight: 900;
  background: linear-gradient(45deg, #ffd700, #ffed4e, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
  letter-spacing: 3px;
`;

const BalanceDisplay = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(0, 0, 0, 0.3);
  padding: 10px 20px;
  border-radius: 25px;
  border: 2px solid #6b46c1;
`;

const CoinIcon = styled.span`
  font-size: 24px;
`;

const BalanceAmount = styled.span`
  color: #ffd700;
  font-size: 20px;
  font-weight: 600;
`;

const GameContent = styled.div`
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
`;

const SidePanel = styled.div<{ side: 'left' | 'right' }>`
  width: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
  border: 2px solid rgba(107, 70, 193, 0.3);
`;

const MeterTitle = styled.h3`
  color: #ffed4e;
  font-size: 14px;
  text-align: center;
  font-weight: 600;
`;

const MeterContainer = styled.div`
  width: 30px;
  height: 150px;
  background: rgba(0, 0, 0, 0.5);
  border: 2px solid #6b46c1;
  border-radius: 15px;
  overflow: hidden;
  position: relative;
`;

const MeterFill = styled.div<{ progress: number }>`
  position: absolute;
  bottom: 0;
  width: 100%;
  height: ${props => props.progress}%;
  background: linear-gradient(to top, #6b46c1, #9f7aea);
  transition: height 0.5s ease;
`;

const MeterValue = styled.span`
  color: white;
  font-size: 16px;
  font-weight: 600;
`;

const VoidOrbs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const VoidOrb = styled.div<{ active: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid #6b46c1;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  background: ${props => props.active 
    ? 'radial-gradient(circle, #9f7aea, #6b46c1)' 
    : 'rgba(0, 0, 0, 0.5)'};
  color: ${props => props.active ? '#ffd700' : '#333'};
  transition: all 0.3s;
`;

const ReelsContainer = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ReelsFrame = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  padding: 30px;
  background: radial-gradient(ellipse at center, rgba(107, 70, 193, 0.1), rgba(0, 0, 0, 0.5));
  border: 3px solid #6b46c1;
  border-radius: 20px;
  box-shadow: inset 0 0 30px rgba(107, 70, 193, 0.3);
`;

const Reel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Symbol = styled.div<{ isSpinning: boolean }>`
  width: 80px;
  height: 80px;
  background: radial-gradient(circle, rgba(107, 70, 193, 0.2), rgba(0, 0, 0, 0.4));
  border: 2px solid rgba(107, 70, 193, 0.5);
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  ${props => props.isSpinning && css`
    animation: ${spinAnimation} 0.2s linear infinite;
  `}
`;

const SymbolEmoji = styled.span`
  font-size: 40px;
`;

const WinAnimation = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 48px;
  font-weight: 900;
  color: #ffd700;
  text-shadow: 0 0 30px rgba(255, 215, 0, 0.8);
  animation: ${winPulse} 2s ease-in-out;
  pointer-events: none;
`;

const Footer = styled.footer`
  padding: 20px;
  background: linear-gradient(90deg, rgba(107, 70, 193, 0.2), rgba(42, 8, 69, 0.2));
  border-top: 2px solid rgba(107, 70, 193, 0.3);
`;

const ControlPanel = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;

const ActionButton = styled.button`
  padding: 12px 24px;
  background: linear-gradient(135deg, #6b46c1, #553c9a);
  color: white;
  border: none;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(107, 70, 193, 0.4);
  }
`;

const SpinButton = styled.button`
  padding: 15px 40px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  color: #2a0845;
  border: none;
  border-radius: 30px;
  font-size: 20px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 2px;

  &:hover:not(:disabled) {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 5px 20px rgba(255, 215, 0, 0.6);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const BetControls = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(0, 0, 0, 0.3);
  padding: 5px;
  border-radius: 20px;
`;

const BetButton = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #6b46c1;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 18px;
  transition: all 0.3s;

  &:hover {
    background: #7c3aed;
    transform: scale(1.1);
  }
`;

const BetDisplay = styled.span`
  color: white;
  font-size: 14px;
  font-weight: 600;
  padding: 0 10px;
`;