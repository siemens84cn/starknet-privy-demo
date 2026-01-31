import { useState } from 'react'
import starknetLogo from './assets/starknet-logo.png'
import viteLogo from '/vite.svg'
import './App.css'
import { usePrivy } from '@privy-io/react-auth';
import { useStarknet } from './privy-starknet-provider';
import { useCounter } from './hooks/useCounter';
import { contractAddress } from './env.ts';
import { toast } from "react-toastify";

function App() {
  const [count, setCount] = useState(0)
  const { ready, authenticated, user, login, logout } = usePrivy();
  const {
    isInitializing,
    address,
    balance,
    isDeployed,
    txPending,
    executeGaslessTransaction,
  } = useStarknet();
  const { counter } = useCounter();
  const handleTransaction = async () => {
    toast.info("Transaction submitted!", { autoClose: 3000 });

    const result = await executeGaslessTransaction([
      {
        contractAddress: contractAddress,
        entrypoint: "increment",
        calldata: [],
      },
    ]);

    if (result.success) {
      console.log("✅ Gasless transaction confirmed!");
      toast.success("Transaction confirmed!", { autoClose: 3000 });
    } else {
      toast.error(result.error, { autoClose: 3000 });
    }
  };

  if (!ready) {
    return <div>Loading...</div>;
  }

  if (isInitializing) {
    return <h1>Initializing Starknet...</h1>;
  }

  return (
    <>
      <div>
        {/* <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a> */
          <a href="https://www.starknet.io/" target="_blank">
            <img src={starknetLogo} className="logo react" alt="Starknet logo" />
          </a>
        }
      </div>
      <h1>Starknet Counter Demo</h1>
      <p>
        {`Hello, ${user?.id || 'Guest'}!`}
      </p>
      {authenticated ? (
        <div>
          <p>Address: {contractAddress}</p>
          <p>ETH Balance: {balance?.eth}</p>
          <p>STRK Balance: {balance?.strk}</p>
          <p>Deployed: {isDeployed ? 'Yes' : 'No'}</p>
          <p>Counter: {counter}</p>
          <button
            onClick={handleTransaction}
            disabled={txPending}
          >
            Increment
          </button>
          <button onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <button onClick={login}>
          Login
        </button>
      )}
    </>
  )
}

export default App
