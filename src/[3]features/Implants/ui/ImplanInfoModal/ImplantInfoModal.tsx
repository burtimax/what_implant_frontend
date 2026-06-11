import {
  Button,
  ModalFooter,
  ModalBody,
  ModalContent,
  Modal,
  ModalHeader,
  UseDisclosureProps,
  Image,
} from "@heroui/react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Implant } from "shared/api/implants/implants.types";
import { useState } from "react";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { implantFileLink } from "shared/consts/implant.conts";
import { useGetFilters } from "shared/api/filters/filters.query";

interface ImplantInfoModalProps {
  implant: Implant;
  modalState: UseDisclosureProps;
}

export const ImplantInfoModal = ({
  implant,
  modalState: { isOpen, onClose },
}: ImplantInfoModalProps) => {
  const [isFullScreenOpen, setIsFullScreenOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { data: filters } = useGetFilters({
    pageNumber: "1",
    pageSize: "10000",
  });

  const handleOpenFullScreen = (index: number) => {
    setCurrentImageIndex(index);
    setIsFullScreenOpen(true);
  };

  const handleCloseFullScreen = () => {
    setIsFullScreenOpen(false);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % implant?.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + implant?.images.length) % implant?.images.length
    );
  };

  const getFilterName = (groupId: number): string => {
    const findFilter = filters?.data?.find(
      (filter) => filter.id === groupId && filter.features.length > 1
    );

    return (findFilter?.name && findFilter.name + ":") || "";
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="5xl"
        backdrop="blur"
        className="rounded-2xl"
      >
        <ModalContent className="bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-4 max-h-[90vh] flex flex-col">
          <ModalHeader className="flex justify-between items-center border-b border-blue-200 dark:border-gray-700 p-4">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              {implant?.name || "Без названия"}
            </h2>
          </ModalHeader>
          <ModalBody className="p-4 flex-1 overflow-y-auto">
            <div className="grid grid-cols-2 gap-10">
              <div className="flex items-center justify-center">
                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  spaceBetween={10}
                  slidesPerView={1}
                  className="w-full h-full"
                  loop
                  onSlideChange={(swiper) =>
                    setCurrentImageIndex(swiper.realIndex)
                  }
                >
                  {implant?.images?.map((image, index) => (
                    <SwiperSlide
                      className="border border-blue-200 rounded-lg"
                      style={{
                        width: "450px !important",
                      }}
                      key={image.id}
                    >
                      <div
                        className="h-full items-center rounded-lg p-2 flex justify-center cursor-pointer"
                        onClick={() => handleOpenFullScreen(index)}
                      >
                        <Image
                          src={`${implantFileLink}${image.fileName}`}
                          alt={`${image.fileName} изображение`}
                          className="w-full h-auto max-h-[300px] object-fill rounded-lg shadow-md"
                          fallbackSrc="/placeholder-image.jpg"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div className="flex flex-col gap-4">
                <div className="bg-blue-primary  p-3 rounded-lg shadow-sm">
                  <h3 className="text-lg font-medium text-gray-100">
                    Имплантат
                  </h3>
                  <p className="text-sm text-gray-100">
                    <strong>Название:</strong> {implant?.name || "Не указано"}
                  </p>
                  <p className="text-sm text-gray-100">
                    <strong>Артикул:</strong>{" "}
                    {implant?.referenceNumber || "Не указан"}
                  </p>
                  <p className="text-sm text-gray-100">
                    <strong>Размер:</strong> {implant?.size || "Не указан"}
                  </p>
                </div>
                <div className="bg-blue-primary p-3 rounded-lg shadow-sm">
                  <h3 className="text-lg font-medium text-gray-100">
                    Компания
                  </h3>
                  <p className="text-sm text-gray-100">
                    <strong>Название:</strong>{" "}
                    {implant?.company?.name || "Не указана"}
                  </p>
                  <p className="text-sm text-gray-100">
                    <strong>Сайт:</strong>{" "}
                    {implant?.company?.website || "Не указан"}
                  </p>
                  <p className="text-sm text-gray-100">
                    <strong>Телефон:</strong>{" "}
                    {implant?.company?.phone || "Не указан"}
                  </p>
                  <p className="text-sm text-gray-100">
                    <strong>Email:</strong>{" "}
                    {implant?.company?.email || "Не указан"}
                  </p>
                </div>
              </div>
              <div className="col-span-2">
                <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-2">
                  Характеристики имплантата
                </h3>
                {implant?.features
                  .filter((feat) => feat.feature.isFilterItem)
                  ?.map((feature) => (
                    <div
                      key={feature.id}
                      className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg shadow-sm mb-2"
                    >
                      <h4 className="text-md font-semibold">
                        <span className="text-blue-primary dark:text-blue-400">
                          {getFilterName(feature.feature.groupId)}
                        </span>{" "}
                        <span className="text-[#22a17c] dark:text-white">
                          {feature.feature.name}
                        </span>
                      </h4>
                    </div>
                  ))}
              </div>
            </div>
          </ModalBody>
          <ModalFooter className="border-t border-blue-200 dark:border-gray-700 p-4 mt-auto">
            <Button
              color="primary"
              variant="flat"
              onPress={onClose}
              className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-800 rounded-lg"
            >
              Закрыть
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <Modal
        isOpen={isFullScreenOpen}
        onClose={handleCloseFullScreen}
        size="full"
        backdrop="blur"
        className="rounded-none"
      >
        <ModalContent className="flex items-center justify-center p-4 rounded-lg">
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={`${implantFileLink}${implant?.images[currentImageIndex]?.fileName}`}
              alt={`${implant?.images[currentImageIndex]?.fileName} изображение`}
              className="max-w-[90vw] h-[90vh] object-fill rounded-lg"
              fallbackSrc="/placeholder-image.jpg"
            />
            <Button
              isIconOnly
              radius="full"
              size="md"
              variant="light"
              onPress={handlePrevImage}
              className="absolute left-4 text-white hover:text-gray-300"
              aria-label="Предыдущее изображение"
            >
              <IconArrowLeft className="h-6 w-6" />
            </Button>
            <Button
              isIconOnly
              radius="full"
              size="md"
              variant="light"
              onPress={handleNextImage}
              className="absolute right-4 text-white hover:text-gray-300"
              aria-label="Следующее изображение"
            >
              <IconArrowRight className="h-6 w-6" />
            </Button>
          </div>
          <ModalFooter className="w-full justify-end">
            <Button
              onPress={handleCloseFullScreen}
              variant="flat"
              color="danger"
            >
              Закрыть
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
