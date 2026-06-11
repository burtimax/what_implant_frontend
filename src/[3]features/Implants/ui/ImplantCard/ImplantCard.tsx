import React from "react";
import { Card, CardBody, Image, useDisclosure, Divider } from "@heroui/react";
import { Implant } from "shared/api/implants/implants.types";
import { implantFileLink } from "shared/consts/implant.conts";
import { ImplantInfoModal } from "../ImplanInfoModal/ImplantInfoModal";

interface ImplantCardProps {
  implant: Implant;
}

export const ImplantCard: React.FC<ImplantCardProps> = ({ implant }) => {
  const modalState = useDisclosure();

  return (
    <>
      <Card
        className={`w-full max-w-64 relative rounded-lg overflow-hidden shadow-lg transition-transform duration-300 transform max-h-[450px] bg-transparent`}
        isPressable
        onPress={modalState.onOpen}
      >
        <CardBody className="flex flex-col flex-wrap p-0 sm:flex-nowrap max-w-64">
          <div className="w-full flex justify-center items-center relative py-2">
            <Image
              removeWrapper
              alt={`${implant.name} изображение`}
              className="rounded-t-lg"
              src={`${implantFileLink}${implant?.images?.[0]?.fileName}`}
              fallbackSrc="/placeholder-image.jpg"
            />
          </div>
          <div className="px-4 py-5 flex flex-col justify-between bg-[#D8EBFE] dark:bg-gray-800">
            <div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                {implant?.name || "Без названия"}
              </h3>
              <Divider className="my-1" />
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <p>
                  <strong>Компания:</strong>{" "}
                  {implant?.company.name || "Не указана"}
                </p>
                <p>
                  <strong>Размер:</strong> {implant?.size || "Неизвестен"}
                </p>
                <p>
                  <strong>Материал:</strong> {implant?.material || "Не указан"}
                </p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
      <ImplantInfoModal implant={implant} modalState={modalState} />
    </>
  );
};
