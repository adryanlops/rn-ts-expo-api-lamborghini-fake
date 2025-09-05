import { fetchGetCardData } from "../../apis/getCars";
import { CarModel } from "./props";

// fazer uma solicitação para API
export const loadCarData = async (
  id: number,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  const response = await fetchGetCardData(id);
  try {
    if (response) setCarData(response);
  } catch (error) {
    console.log("erro ao buscar da api", error);
  }
};

export const handlePreviousIten = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  let response = null;
  try {
    if (carData && carData?.id > 1) {
      response = await fetchGetCardData(carData.id - 1);
    }

    if (response) {
      setCarData(response);
    }
  } catch (error) {
    console.log("error ao chamar a api", error);
    setCarData(null);
  }
};

export const handleNextIten = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  let response = null;
  try {
    if (carData && carData?.id < 10) {
      response = await fetchGetCardData(carData.id + 1);
    }

    if (response) {
      setCarData(response);
    }
  } catch (error) {
    console.log("error ao chamar a api", error);
    setCarData(null);
  }
};
